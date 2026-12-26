# AGENTS.md — moocking.com

Repozytorium: https://github.com/jakubiszon26/moocking.com

Dokument definiuje zasady współpracy z agentami AI, architekturę aplikacji, stos technologiczny oraz konwencje obowiązujące w projekcie **moocking.com** (system rezerwacji noclegów).

---

## 1. Podział odpowiedzialności

### Strefa autora — `backend/` (nie modyfikuj bez wyraźnej prośby)
- Logika biznesowa, endpointy Express, kontrolery, serwisy, middleware autoryzacji i ról, schemat i zapytania Prisma, walidacja, testy oraz mechanizm synchronizacji z Algolią (zapis do tabeli kolejki + skrypt CLI) **tworzy autor samodzielnie**.
- **Zakaz domyślnego generowania kodu backendu:** nie pisz gotowych implementacji i nie modyfikuj plików z logiką w `backend/`, chyba że autor wprost poprosi o konkretny fragment lub poprawkę.
- **Domyślna rola AI w obszarze backendu:**
  - code review (wyłapywanie błędów, edge case'ów, problemów wydajnościowych i luk bezpieczeństwa),
  - wyjaśnianie koncepcji i podpowiadanie kierunków architektonicznych bez gotowej implementacji,
  - pomoc w debugowaniu (analiza logów i błędów),
  - konfiguracja i minimalny boilerplate wyłącznie na prośbę.

### Strefa dozwolona dla AI — `frontend/`, style i infrastruktura
- Komponenty i widoki React (JS), formularze, podpięcie zapytań `axios`, style CSS.
- Konfiguracja środowiska i infrastruktury (`docker-compose.yml`, `jenkins/`, `.env.example`, konfiguracja Vite, skrypty seedujące dane testowe).
- Zmiany zawsze ograniczaj wyłącznie do zakresu bieżącego polecenia.

---

## 2. Zasada prostoty (KISS)

- Kod ma pozostać prosty, czytelny i łatwy w utrzymaniu.
- **Unikaj over-engineeringu:**
  - brak mikroserwisów, CQRS, DDD, brokerów kolejek (RabbitMQ/Kafka), Redisa, Reduxa, Next.js, GraphQL i ciężkich bibliotek UI;
  - prosty, warstwowy podział w backendzie (`routes` → `controllers` / `services` → `prisma`);
  - minimum zależności — nie dodawaj nowych paczek bez konkretnego uzasadnienia i zgody autora.

---

## 3. Stos technologiczny

- **Backend:** Node.js + Express + TypeScript
- **ORM i baza danych:** Prisma ORM + PostgreSQL
  - Deklaratywny schemat w `backend/prisma/schema.prisma` + migracje (`prisma migrate`).
  - Typowane, parametryzowane zapytania przez klienta Prisma (ochrona przed SQL Injection; unikać surowego SQL, a jeśli konieczne — wyłącznie bezpieczne `Prisma.sql`).
- **Frontend:** React (czysty JavaScript, bez TS) + **Vite** + **Axios** + prosty CSS
  - Etykiety interfejsu po polsku.
- **Infrastruktura:** `docker-compose.yml` z usługami:
  - `postgres` (baza danych PostgreSQL),
  - `jenkins` (harmonogram i uruchamianie joba synchronizacji z Algolią).
- **Wyszukiwarka:** **Algolia** zasilana asynchronicznie z PostgreSQL przez tabelę kolejki i job w Jenkinsie.

---

## 4. Struktura repozytorium

```text
.
├── AGENTS.md
├── README.md
├── docker-compose.yml
├── .env.example
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── jobs/          # skrypt CLI synchronizacji z Algolią
│   │   ├── lib/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── app.ts
│   │   └── index.ts
│   ├── tests/
│   ├── package.json
│   └── tsconfig.json
├── frontend/              # Vite + React (JS) + Axios
│   ├── src/
│   └── package.json
└── jenkins/
    ├── Dockerfile
    └── Jenkinsfile
```

---

## 5. Architektura i zakres funkcjonalny

### Przepływ rezerwacji
1. **Wyszukiwarka ofert (mieszkania i domy):**
   - wybór miejscowości,
   - data zameldowania i data wymeldowania,
   - liczba dorosłych i liczba dzieci (opcjonalnie liczba pokoi oraz filtry udogodnień).
2. **Lista ofert:**
   - nazwa noclegu, zdjęcie, mapa lokalizacji, opis, wyliczona cena oraz akcja **„Rezerwuj”**.
3. **Formularz rezerwacji:**
   - Imię, Nazwisko, Adres e-mail, Kraj/region, Numer telefonu + przycisk **„Zarezerwuj”**.

### Role i kontrola dostępu
- **3 role w bazie danych** (+ niezalogowany gość przeglądający oferty):
  - `client` — składanie rezerwacji i obsługa panelu klienta.
  - `owner` — dodawanie ofert, edycja cen i danych **własnych** ofert (`accommodation.ownerId === user.id`), podgląd rezerwacji i statystyk swoich obiektów.
  - `admin` — pełny dostęp administracyjny: zarządzanie wszystkimi ofertami, rezerwacjami, użytkownikami oraz globalnymi statystykami.
- Bezpieczne hashowanie haseł (`bcrypt` lub `argon2`), nigdy nie zwracane w odpowiedziach API.
- Middleware weryfikujący uwierzytelnienie (JWT), rolę / ACL oraz własność zasobu dla `owner`.

### Panele użytkowników
- **Panel klienta:** dane konta, historia rezerwacji, anulowanie rezerwacji, opinie o noclegach, ulubione oferty.
- **Panel właściciela / administratora:** dodawanie ofert, edycja cen i szczegółów ofert, podgląd rezerwacji, podstawowe statystyki (liczba rezerwacji, przychód, obłożenie).

### Bezpieczeństwo, walidacja i testy
- Walidacja danych wejściowych po stronie backendu (`zod`).
- Rate limiting (`express-rate-limit`) oraz nagłówki bezpieczeństwa (`helmet`, w tym blokada osadzania w `iframe`).
- Ochrona przed SQL Injection (parametryzowane zapytania Prisma).
- Sekrety wyłącznie w `.env` (`.env` w `.gitignore`, szablon w `.env.example`).
- Testy automatyczne (`vitest` + `supertest`) obejmujące walidację wejścia, endpointy API oraz autoryzację i kontrolę dostępu.

### Asynchroniczna synchronizacja z Algolią (Outbox + Jenkins)
1. Zmiany w ofertach w PostgreSQL (dodanie, aktualizacja ceny/danych, dezaktywacja `isActive = false`) zapisują wpis w tabeli kolejki `AccommodationSyncQueue`.
2. Job w **Jenkinsie** (uruchamiany cyklicznie cronem oraz ręcznie) wywołuje skrypt CLI w backendzie (`npm run sync:algolia`).
3. Skrypt pobiera oczekujące rekordy z `AccommodationSyncQueue`, aktualizuje lub usuwa dokumenty w indeksie Algolii (z użyciem klucza administracyjnego z `.env`) i oznacza rekordy jako zsynchronizowane (`status`, `syncedAt`).
4. Klucz administracyjny Algolii pozostaje wyłącznie po stronie backendu i joba Jenkinsa — nigdy nie trafia na frontend.

---

## 6. Konwencje pracy dla agenta AI

- **Język:** rozmowa z autorem i teksty UI po polsku; nazwy w kodzie, bazie danych i endpointach (`/api/auth`, `/api/accommodations`, `/api/reservations`, `/api/users`, `/api/reviews`, `/api/favorites`) po angielsku.
- **Bezpieczeństwo sekretów:** nigdy nie umieszczaj kluczy API, haseł ani tokenów w kodzie; każdy nowy sekret dodawaj do `.env.example`.
- **Małe, precyzyjne kroki:** nie refaktoruj plików poza zakresem bieżącego zadania i nie nadpisuj kodu autora bez wyraźnej zgody.
- **W razie wątpliwości przy backendzie:** zapytaj lub podaj krótką wskazówkę zamiast edytować plik.

# moocking.com

System rezerwacji noclegów.

## Stos technologiczny
- **Backend:** Node.js + Express + TypeScript + Prisma ORM + PostgreSQL
- **Frontend:** React (JavaScript) + Vite + Axios
- **Infra:** Docker Compose (`postgres` + `jenkins`)
- **Wyszukiwarka:** Algolia + tabela pośrednia w PostgreSQL + job w Jenkinsie (Publish & Synchronize)

## Szybki start

1. Skopiuj plik ze zmiennymi środowiskowymi i uzupełnij sekrety:
   ```bash
   cp .env.example .env
   ```

2. Uruchom bazę danych PostgreSQL oraz Jenkinsa:
   ```bash
   docker compose up -d --build
   ```
   - PostgreSQL: `localhost:5432`
   - Jenkins: `http://localhost:8080`
     - Początkowe hasło admina Jenkinsa:
       ```bash
       docker exec moocking-jenkins cat /var/jenkins_home/secrets/initialAdminPassword
       ```

3. Uruchom backend:
   ```bash
   cd backend
   npm install
   npx prisma generate
   npm run dev
   ```
   - Przykładowy endpoint: `GET http://localhost:4000/api/health`
   - Testy: `npm test`
   - Ręczne odpalenie skryptu synchronizacji: `npm run sync:algolia`

4. Uruchom frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   - Aplikacja: `http://localhost:5173`

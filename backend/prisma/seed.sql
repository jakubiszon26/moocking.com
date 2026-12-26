-- ============================================================================
-- moocking.com — Seed bazy danych PostgreSQL (dane testowe)
-- Hasło dla wszystkich kont testowych: Password123! (hash argon2id)
-- ============================================================================

BEGIN;

-- Czyszczenie danych testowych (bezpieczne wielokrotne uruchamianie skryptu)
TRUNCATE TABLE
  "AccommodationUserFavorite",
  "AccommodationSyncQueue",
  "AccommodationReview",
  "AccommodationPrice",
  "AccommodationPicture",
  "Reservation",
  "Accommodation",
  "Acl",
  "User",
  "Role"
RESTART IDENTITY CASCADE;

-- ============================================================================
-- 1. Role (3 role w bazie: client, owner, admin)
-- ============================================================================
INSERT INTO "Role" ("id", "name") VALUES
  (1, 'client'),
  (2, 'owner'),
  (3, 'admin');

-- ============================================================================
-- 2. ACL (przykładowe uprawnienia tras dla ról)
-- ============================================================================
INSERT INTO "Acl" ("roleId", "destination") VALUES
  -- client
  (1, '/api/reservations'),
  (1, '/api/reviews'),
  (1, '/api/favorites'),
  (1, '/api/users/me'),
  -- owner
  (2, '/api/accommodations'),
  (2, '/api/owner/accommodations'),
  (2, '/api/owner/reservations'),
  (2, '/api/owner/stats'),
  (2, '/api/users/me'),
  -- admin
  (3, '/api/accommodations'),
  (3, '/api/reservations'),
  (3, '/api/reviews'),
  (3, '/api/favorites'),
  (3, '/api/users'),
  (3, '/api/admin/stats'),
  (3, '/api/admin/sync');

-- ============================================================================
-- 3. Użytkownicy (hasło dla każdego konta: Password123!)
-- ============================================================================
INSERT INTO "User" (
  "id", "roleId", "username", "email", "firstName", "lastName",
  "phoneNumber", "dialCode", "country", "passwordHash", "createdAt", "updatedAt"
) VALUES
  (1, 3, 'admin', 'admin@moocking.com', 'Jakub', 'Administrator',
   '600100100', '+48', 'Polska', '$argon2id$v=19$m=65536,t=3,p=4$5LKAkvWSV/AX7P7XA57dFA$9niP1//k9VgGLILwvVUXT+tNwGCGc7pvjfIZooYtcBQ', NOW(), NOW()),
  (2, 2, 'anna_host', 'anna.nowak@moocking.com', 'Anna', 'Nowak',
   '600200201', '+48', 'Polska', '$argon2id$v=19$m=65536,t=3,p=4$5LKAkvWSV/AX7P7XA57dFA$9niP1//k9VgGLILwvVUXT+tNwGCGc7pvjfIZooYtcBQ', NOW(), NOW()),
  (3, 2, 'marek_host', 'marek.wisniewski@moocking.com', 'Marek', 'Wiśniewski',
   '600200202', '+48', 'Polska', '$argon2id$v=19$m=65536,t=3,p=4$5LKAkvWSV/AX7P7XA57dFA$9niP1//k9VgGLILwvVUXT+tNwGCGc7pvjfIZooYtcBQ', NOW(), NOW()),
  (4, 1, 'jan_kowalski', 'jan.kowalski@example.com', 'Jan', 'Kowalski',
   '600300301', '+48', 'Polska', '$argon2id$v=19$m=65536,t=3,p=4$5LKAkvWSV/AX7P7XA57dFA$9niP1//k9VgGLILwvVUXT+tNwGCGc7pvjfIZooYtcBQ', NOW(), NOW()),
  (5, 1, 'kasia_zielinska', 'kasia.zielinska@example.com', 'Katarzyna', 'Zielińska',
   '600300302', '+48', 'Polska', '$argon2id$v=19$m=65536,t=3,p=4$5LKAkvWSV/AX7P7XA57dFA$9niP1//k9VgGLILwvVUXT+tNwGCGc7pvjfIZooYtcBQ', NOW(), NOW());

-- ============================================================================
-- 4. Noclegi (3 miejscowości: Kraków, Gdańsk, Zakopane; mieszkania i domy)
-- ============================================================================
INSERT INTO "Accommodation" (
  "id", "ownerId", "fixedPriceInCents", "createdAt", "updatedAt",
  "name", "description", "city", "country", "type", "address",
  "lat", "long", "maxAdults", "maxChildren",
  "singleBedsCount", "kingSizeBedsCount", "bedroomCount", "restroomCount",
  "amenities", "isActive"
) VALUES
  -- Kraków (owner: Anna)
  (1, 2, 32000, NOW(), NOW(),
   'Apartament Kazimierz Loft',
   'Jasny, nowoczesny apartament w sercu krakowskiego Kazimierza. W pełni wyposażona kuchnia, szybkie Wi-Fi i ciche podwórko.',
   'Kraków', 'Polska', 'apartment', 'ul. Józefa 18, 31-056 Kraków',
   50.0516, 19.9462, 4, 2, 2, 1, 2, 1,
   ARRAY['wifi', 'kitchen', 'air_conditioning', 'washer', 'coffee_machine'], true),

  (2, 2, 24000, NOW(), NOW(),
   'Studio Rynek Główny',
   'Przytulne studio 3 minuty pieszo od Rynku Głównego. Idealne dla pary na weekendowy wyjazd do Krakowa.',
   'Kraków', 'Polska', 'apartment', 'ul. Floriańska 24, 31-021 Kraków',
   50.0632, 19.9410, 2, 1, 0, 1, 1, 1,
   ARRAY['wifi', 'kitchen', 'smart_tv', 'elevator'], true),

  -- Gdańsk (owner: Anna & Marek)
  (3, 2, 38000, NOW(), NOW(),
   'Apartament Motława View',
   'Przestronne mieszkanie z balkonem i widokiem na rzekę Motławę oraz Żuraw. W cenie miejsce w hali garażowej.',
   'Gdańsk', 'Polska', 'apartment', 'ul. Szafarnia 11, 80-755 Gdańsk',
   54.3512, 18.6598, 4, 2, 2, 1, 2, 1,
   ARRAY['wifi', 'parking', 'balcony', 'kitchen', 'dishwasher'], true),

  (4, 3, 55000, NOW(), NOW(),
   'Dom Nadmorski Jelitkowo',
   'Komfortowy dom z ogrodem 400 metrów od plaży w Jelitkowie. Taras, grill oraz strefa zabaw dla dzieci.',
   'Gdańsk', 'Polska', 'house', 'ul. Bursztynowa 9, 80-342 Gdańsk',
   54.4264, 18.5906, 6, 3, 2, 2, 3, 2,
   ARRAY['wifi', 'parking', 'garden', 'bbq', 'pet_friendly', 'kitchen'], true),

  -- Zakopane (owner: Marek)
  (5, 3, 62000, NOW(), NOW(),
   'Willa Giewont z Basenem i Sauną',
   'Drewniany dom w stylu podhalańskim z panoramicznym widokiem na Tatry, podgrzewanym basenem i prywatną sauną.',
   'Zakopane', 'Polska', 'house', 'ul. Kościeliska 47, 34-500 Zakopane',
   49.2951, 19.9369, 6, 4, 2, 2, 3, 2,
   ARRAY['pool', 'sauna', 'wifi', 'parking', 'fireplace', 'mountain_view'], true),

  (6, 3, 29000, NOW(), NOW(),
   'Apartament Krupówki Panorama',
   'Wygodny apartament rodzinny blisko Krupówek z narciarnią i widokiem na Gubałówkę.',
   'Zakopane', 'Polska', 'apartment', 'ul. Krupówki 52, 34-500 Zakopane',
   49.2934, 19.9541, 4, 2, 2, 1, 2, 1,
   ARRAY['wifi', 'parking', 'ski_storage', 'balcony', 'kitchen'], true),

  -- Nieaktywna oferta (do testu filtrowania isActive = false i usuwania z Algolii)
  (7, 2, 19000, NOW(), NOW(),
   'Pokój Stare Podgórze (archiwalny)',
   'Oferta tymczasowo wyłączona z rezerwacji — do testów flagi isActive.',
   'Kraków', 'Polska', 'apartment', 'ul. Kalwaryjska 12, 30-509 Kraków',
   50.0439, 19.9478, 2, 0, 2, 0, 1, 1,
   ARRAY['wifi'], false);

-- ============================================================================
-- 5. Zdjęcia ofert (stabilne URL-e z Unsplash)
-- ============================================================================
INSERT INTO "AccommodationPicture" ("accommodationId", "staticImageUrl") VALUES
  (1, 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80'),
  (1, 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80'),
  (2, 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80'),
  (3, 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1000&q=80'),
  (4, 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80'),
  (5, 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1000&q=80'),
  (5, 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=80'),
  (6, 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80'),
  (7, 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80');

-- ============================================================================
-- 6. Ceny sezonowe (przykładowe przedziały dla wybranych ofert)
-- ============================================================================
INSERT INTO "AccommodationPrice" ("accommodationId", "from", "to", "priceInCents") VALUES
  (1, '2027-06-01 00:00:00', '2027-08-31 23:59:59', 39000),
  (3, '2027-06-15 00:00:00', '2027-08-31 23:59:59', 49000),
  (4, '2027-06-15 00:00:00', '2027-08-31 23:59:59', 72000),
  (5, '2027-01-15 00:00:00', '2027-02-28 23:59:59', 85000);

-- ============================================================================
-- 7. Rezerwacje (przykładowe statusy: 0 = potwierdzona, 1 = anulowana)
-- ============================================================================
INSERT INTO "Reservation" (
  "from", "to", "userId", "accommodationId", "note",
  "status", "totalPriceInCents", "adults", "children", "createdAt"
) VALUES
  -- Potwierdzona, historyczna (do opinii i statystyk)
  ('2026-11-10 15:00:00', '2026-11-13 11:00:00', 4, 1, 'Przyjazd ok. 18:00', 0, 96000, 2, 1, NOW() - INTERVAL '45 days'),
  -- Potwierdzona, nadchodząca (do podglądu i testu anulowania)
  ('2027-02-12 15:00:00', '2027-02-15 11:00:00', 4, 5, 'Poprosimy o przygotowanie sauny', 0, 255000, 4, 2, NOW() - INTERVAL '5 days'),
  -- Anulowana przez klienta
  ('2027-03-05 15:00:00', '2027-03-07 11:00:00', 5, 3, 'Zmiana planów wyjazdowych', 1, 76000, 2, 0, NOW() - INTERVAL '10 days'),
  -- Potwierdzona dla drugiego klienta
  ('2027-01-20 15:00:00', '2027-01-24 11:00:00', 5, 4, NULL, 0, 220000, 3, 2, NOW() - INTERVAL '2 days');

-- ============================================================================
-- 8. Opinie o noclegach
-- ============================================================================
INSERT INTO "AccommodationReview" (
  "userId", "accommodationId", "title", "description", "rating", "createdAt"
) VALUES
  (4, 1, 'Świetna lokalizacja i czystość',
   'Bardzo ładny apartament, wszędzie blisko, kontakt z właścicielką wzorowy.', 5, NOW() - INTERVAL '40 days'),
  (5, 3, 'Piękny widok na Motławę',
   'Balkon robi ogromne wrażenie wieczorem. Jedyny minus to nieco wolne Wi-Fi.', 4, NOW() - INTERVAL '20 days'),
  (4, 5, 'Willa marzeń w Zakopanem',
   'Basen i sauna po nartach to strzał w dziesiątkę. Na pewno wrócimy!', 5, NOW() - INTERVAL '12 days');

-- ============================================================================
-- 9. Ulubione oferty klientów
-- ============================================================================
INSERT INTO "AccommodationUserFavorite" ("accommodationId", "userId") VALUES
  (1, 4),
  (5, 4),
  (3, 5),
  (4, 5);

-- ============================================================================
-- 10. Kolejka synchronizacji z Algolią (status = 0 -> oczekujące na job Jenkinsa)
-- ============================================================================
INSERT INTO "AccommodationSyncQueue" ("accommodationId", "data", "status", "createdAt", "syncedAt")
SELECT
  a."id",
  jsonb_build_object(
    'objectID', a."id"::text,
    'name', a."name",
    'description', a."description",
    'city', a."city",
    'country', a."country",
    'type', a."type",
    'address', a."address",
    'fixedPriceInCents', a."fixedPriceInCents",
    'maxAdults', a."maxAdults",
    'maxChildren', a."maxChildren",
    'amenities', a."amenities",
    'isActive', a."isActive",
    '_geoloc', CASE
      WHEN a."lat" IS NOT NULL AND a."long" IS NOT NULL
      THEN jsonb_build_object('lat', a."lat", 'lng', a."long")
      ELSE NULL
    END
  ),
  0,
  NOW(),
  NULL
FROM "Accommodation" a;

-- ============================================================================
-- 11. Synchronizacja sekwencji SERIAL po ręcznym wstawieniu ID
-- ============================================================================
SELECT setval(pg_get_serial_sequence('"Role"', 'id'), (SELECT COALESCE(MAX("id"), 1) FROM "Role"));
SELECT setval(pg_get_serial_sequence('"User"', 'id'), (SELECT COALESCE(MAX("id"), 1) FROM "User"));
SELECT setval(pg_get_serial_sequence('"Accommodation"', 'id'), (SELECT COALESCE(MAX("id"), 1) FROM "Accommodation"));

COMMIT;

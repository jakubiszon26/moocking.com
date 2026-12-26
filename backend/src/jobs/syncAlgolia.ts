import { env } from '../config/env.js';
import { prisma } from '../lib/prisma.js';

/**
 * Szkielet joba CLI uruchamianego przez Jenkinsa (`npm run sync:algolia`).
 *
 * Docelowy przepływ (Publish & Synchronize):
 * 1. Pobierz z PostgreSQL niezsynchronizowane rekordy z tabeli pośredniej (np. OfferSyncQueue).
 * 2. Zaktualizuj / usuń odpowiednie obiekty w indeksie Algolii.
 * 3. Oznacz przetworzone rekordy jako zsynchronizowane (lub zapisz błąd).
 */
async function main(): Promise<void> {
  console.log('[sync:algolia] Start joba synchronizacji...');
  console.log(`[sync:algolia] Docelowy indeks: ${env.algoliaIndexName}`);

  await prisma.$queryRaw`SELECT 1`;
  console.log('[sync:algolia] Połączenie z PostgreSQL działa.');

  if (!env.algoliaAppId || !env.algoliaAdminApiKey) {
    console.warn(
      '[sync:algolia] Brak ALGOLIA_APP_ID lub ALGOLIA_ADMIN_API_KEY w .env — pomijam wysyłkę do Algolii.',
    );
    return;
  }

  // TODO: Twoja implementacja pobierania kolejki z Prisma i wysyłki batcha do Algolii
  console.log('[sync:algolia] Szkielet zakończony pomyślnie (brak logiki synchronizacji).');
}

main()
  .catch((error) => {
    console.error('[sync:algolia] Błąd podczas synchronizacji:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

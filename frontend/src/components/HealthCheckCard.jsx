import { useEffect, useState } from 'react';
import { apiClient } from '../api/client';

/**
 * Przykładowy komponent boilerplate demonstrujący zapytania GET i POST przez Axios
 * do przykładowego endpointu /api/health na backendzie.
 */
export function HealthCheckCard() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [message, setMessage] = useState('');
  const [echoResponse, setEchoResponse] = useState('');
  const [echoError, setEchoError] = useState('');

  async function fetchHealth() {
    setLoading(true);
    setError('');
    try {
      const { data } = await apiClient.get('/health');
      setHealth(data);
    } catch (err) {
      setHealth(null);
      setError(err.message || 'Nie udało się połączyć z backendem');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchHealth();
  }, []);

  async function handleEchoSubmit(event) {
    event.preventDefault();
    setEchoResponse('');
    setEchoError('');

    try {
      const { data } = await apiClient.post('/health/echo', { message });
      setEchoResponse(data.echo);
    } catch (err) {
      const details = err.response?.data?.details?.message?.[0];
      setEchoError(details || err.response?.data?.error || 'Błąd zapytania');
    }
  }

  return (
    <section className="card">
      <div className="card-header">
        <h2>Przykładowe połączenie z API (boilerplate)</h2>
        <button type="button" className="btn-secondary" onClick={fetchHealth}>
          Odśwież status
        </button>
      </div>

      {loading && <p className="muted">Sprawdzanie połączenia z backendem...</p>}

      {error && (
        <p className="status-error">
          Brak połączenia z backendem ({error}). Upewnij się, że serwer działa na porcie 4000.
        </p>
      )}

      {health && (
        <div className="status-grid">
          <div>
            <span className="label">API:</span>{' '}
            <strong className="badge-ok">{health.status}</strong>
          </div>
          <div>
            <span className="label">PostgreSQL:</span>{' '}
            <strong className={health.database === 'connected' ? 'badge-ok' : 'badge-warn'}>
              {health.database}
            </strong>
          </div>
          <div>
            <span className="label">Usługa:</span> <span>{health.service}</span>
          </div>
        </div>
      )}

      <hr className="divider" />

      <form className="echo-form" onSubmit={handleEchoSubmit}>
        <label htmlFor="echo-input">Test walidacji POST /api/health/echo:</label>
        <div className="echo-row">
          <input
            id="echo-input"
            type="text"
            placeholder="Wpisz wiadomość (albo zostaw puste, żeby przetestować błąd Zod)"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="submit" className="btn-primary">
            Wyślij
          </button>
        </div>
        {echoResponse && <p className="status-ok">Odpowiedź serwera: {echoResponse}</p>}
        {echoError && <p className="status-error">Walidacja / błąd: {echoError}</p>}
      </form>
    </section>
  );
}

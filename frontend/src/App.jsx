import { HealthCheckCard } from './components/HealthCheckCard';
import './App.css';

export function App() {
  return (
    <div className="app">
      <header className="topbar">
        <div className="container topbar-inner">
          <span className="brand">moocking.com</span>
          <nav className="nav-links">
            <a href="#szukaj">Szukaj noclegów</a>
            <a href="#konto">Logowanie / Konto</a>
          </nav>
        </div>
      </header>

      <section className="hero" id="szukaj">
        <div className="container">
          <h1>Znajdź swój kolejny nocleg</h1>
          <p>
            Szkielet aplikacji gotowy do podpięcia wyszukiwarki, listy ofert, panelu klienta oraz
            panelu właściciela/administratora.
          </p>
        </div>
      </section>

      <main className="container main-content">
        <HealthCheckCard />
      </main>
    </div>
  );
}

export default App;

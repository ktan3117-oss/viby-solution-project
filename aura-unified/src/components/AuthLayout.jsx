import Background from './Background.jsx';

// Background, card and logo shared by every authentication page.
export default function AuthLayout({ children }) {
  return (
    <main className="page">
      <Background />
      <section className="card">
        <p className="brand">
          <svg viewBox="0 0 48 44" aria-hidden="true">
            <path d="M22 42C7 40 0 28 2 13c14 0 23 11 20 29z" fill="#D2E69E" />
            <path d="M22 42C19 20 28 4 47 1c3 22-6 39-25 41z" fill="#D2E69E" />
          </svg>
          AURA
        </p>
        {children}
      </section>
    </main>
  );
}

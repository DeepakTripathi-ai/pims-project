import './home.css';

export default function Home() {
  return (
    <div className="home">

      {/* 🔥 HERO SECTION */}
      <section className="hero">
        <h1>PIMS - Personal Identity Management System</h1>
        <p>
          Securely store, manage and access your personal documents anytime, anywhere.
        </p>

        <a href="/dashboard" className="btn">
          Get Started 🚀
        </a>
      </section>

      {/* 🔥 FEATURES */}
      <section className="features">

        <div className="card">
          <h3>📂 Document Management</h3>
          <p>Upload and organize all your important files in one place.</p>
        </div>

        <div className="card">
          <h3>🔐 Secure Storage</h3>
          <p>Your data is protected with authentication and user-level access.</p>
        </div>

        <div className="card">
          <h3>📁 Categories</h3>
          <p>Group your documents into categories for easy access.</p>
        </div>

        <div className="card">
          <h3>⚡ Fast Access</h3>
          <p>View your documents instantly without searching everywhere.</p>
        </div>

      </section>

      {/* 🔥 ABOUT */}
      <section className="about">
        <h2>Why PIMS?</h2>
        <p>
          PIMS helps you manage your personal identity documents like marksheets,
          certificates, and ID proofs in a structured and secure way.
        </p>
      </section>

      {/* 🔥 FUTURE */}
      <section className="future">
        <h2>Future Scope 🚀</h2>
        <ul>
          <li>🔍 Search functionality</li>
          <li>☁️ Cloud storage integration</li>
          <li>📱 Mobile responsive UI</li>
          <li>📊 Analytics dashboard</li>
        </ul>
      </section>

    </div>
  );
}
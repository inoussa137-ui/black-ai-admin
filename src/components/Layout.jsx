import React from 'react';

const Layout = ({ children }) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
      }}
    >
      <header
        style={{
          background: '#333',
          color: '#fff',
          padding: '10px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>Black AI Admin</div>

        <nav>
          <a
            href="#"
            style={{ color: '#fff', marginLeft: '15px' }}
          >
            Dashboard
          </a>

          <a
            href="#"
            style={{ color: '#fff', marginLeft: '15px' }}
          >
            Stocks
          </a>

          <a
            href="#"
            style={{ color: '#fff', marginLeft: '15px' }}
          >
            Commandes
          </a>
        </nav>
      </header>

      <main
        style={{
          flex: 1,
          padding: '20px',
        }}
      >
        {children}
      </main>

      <footer
        style={{
          background: '#333',
          color: '#fff',
          textAlign: 'center',
          padding: '10px 0',
        }}
      >
        © 2026 Black AI
      </footer>
    </div>
  );
};

export default Layout;
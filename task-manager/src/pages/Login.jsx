function Login({ onLogin }) {
  return (
    <main className="login-page">
      <section className="login-card">
        <span className="login-icon">OK</span>
        <h1>Task Manager</h1>
        <p>Sign in to manage, search, filter, and organize your daily tasks.</p>
        <button type="button" onClick={onLogin}>
          Login
        </button>
      </section>
    </main>
  );
}

export default Login;

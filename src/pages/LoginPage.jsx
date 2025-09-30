import { useState } from 'react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      return setMsg({ type: 'error', text: 'Email y contraseña son obligatorios.' });
    }
    if (password.length < 6) {
      return setMsg({ type: 'error', text: 'La contraseña debe tener al menos 6 caracteres.' });
    }

    setMsg({ type: 'success', text: 'Login exitoso.' });
  };

  return (
    <div className="container my-4" style={{ maxWidth: 480 }}>
      <h2 className="mb-3">Iniciar sesión</h2>
      {msg && (
        <div className={`alert alert-${msg.type === 'success' ? 'success' : 'danger'}`} role="alert">
          {msg.text}
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-4">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">Entrar</button>
      </form>
    </div>
  );
};

export default LoginPage;

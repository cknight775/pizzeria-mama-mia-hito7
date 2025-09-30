import { useState } from 'react';

const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [msg, setMsg] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim() || !confirm.trim()) {
      return setMsg({ type: 'error', text: 'Todos los campos son obligatorios.' });
    }
    if (password.length < 6) {
      return setMsg({ type: 'error', text: 'La contraseña debe tener al menos 6 caracteres.' });
    }
    if (password !== confirm) {
      return setMsg({ type: 'error', text: 'La confirmación no coincide con la contraseña.' });
    }

    setMsg({ type: 'success', text: 'Registro exitoso.' });
  };

  return (
    <div className="container my-4" style={{ maxWidth: 480 }}>
      <h2 className="mb-3">Registro</h2>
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
        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="mb-4">
          <label className="form-label">Confirmar contraseña</label>
          <input
            type="password"
            className="form-control"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">Crear cuenta</button>
      </form>
    </div>
  );
};

export default RegisterPage;

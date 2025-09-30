import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="text-center">
        <div className="mb-4">
          <h1 className="display-1 text-danger fw-bold">404</h1>
          <div className="pizza-icon mb-3" style={{ fontSize: '5rem' }}>
            🍕
          </div>
        </div>
        
        <div className="mb-4">
          <h2 className="h3 text-dark mb-3">¡Oops! Página no encontrada</h2>
          <p className="text-muted lead">
            Parece que esta página se perdió como una pizza sin entregar...
          </p>
          <p className="text-muted">
            La página que buscas no existe o fue movida a otro lugar.
          </p>
        </div>
        
        <div className="d-flex flex-column flex-sm-row gap-2 justify-content-center">
          <Link to="/" className="btn btn-primary btn-lg">
            🏠 Volver al Inicio
          </Link>
          <Link to="/" className="btn btn-outline-secondary btn-lg">
            🍕 Ver Nuestras Pizzas
          </Link>
        </div>
        
        <div className="mt-4">
          <small className="text-muted">
            ¿Necesitas ayuda? Contacta con nuestro equipo de soporte.
          </small>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
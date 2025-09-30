import React from 'react';

const Profile = () => {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header bg-primary text-white">
              <h3 className="mb-0">Mi Perfil</h3>
            </div>
            <div className="card-body">
              <div className="text-center mb-4">
                <img 
                  src="https://via.placeholder.com/100" 
                  alt="Avatar" 
                  className="rounded-circle"
                />
              </div>
              
              <div className="mb-3">
                <label className="form-label"><strong>Email:</strong></label>
                <p className="form-control-plaintext">usuario@pizzeriamamia.com</p>
              </div>
              
              <div className="mb-3">
                <label className="form-label"><strong>Nombre:</strong></label>
                <p className="form-control-plaintext">Usuario de Pizzería</p>
              </div>
              
              <div className="d-grid">
                <button className="btn btn-danger" type="button">
                  🚪 Cerrar Sesión
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
    const { total } = useContext(CartContext);
    const token = false;

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
                <span className="navbar-brand mb-0 h1">Pizzería Mamma Mía</span>
                <div className="d-flex">
                    <Link to="/" className="btn btn-outline-success me-2">
                      🍕  Home
                    </Link>

                    {token ? (
                        <>
                            <Link to="/profile" className="btn btn-outline-light me-2">
                                🔓 Perfil
                            </Link>
                            <button className="btn btn-outline-light me-2">
                                🔒 Cerrar sesión
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-outline-light me-2">
                                🔐 Iniciar sesión
                            </Link>
                            <Link to="/register" className="btn btn-outline-light me-2">
                                🔐 Registrarse
                            </Link>
                            <Link to="/profile" className="btn btn-outline-light me-2">
                                👤 Profile
                            </Link>
                        </>
                    )}
                    <Link to="/cart" className="btn btn-outline-danger">
                        🛒 Total: ${total.toLocaleString()}
                    </Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;


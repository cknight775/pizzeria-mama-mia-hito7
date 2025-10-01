import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { UserContext } from '../context/UserContext';

const Navbar = () => {
    const { total } = useContext(CartContext);
    const { token, logout } = useContext(UserContext);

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
                                🔓 Profile
                            </Link>
                            <button 
                                className="btn btn-outline-light me-2"
                                onClick={logout}
                            >
                                🔒 Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-outline-light me-2">
                                🔐 Login
                            </Link>
                            <Link to="/register" className="btn btn-outline-light me-2">
                                🔐 Register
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


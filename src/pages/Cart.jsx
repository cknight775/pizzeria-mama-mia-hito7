import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { UserContext } from '../context/UserContext';

const Cart = () => {
    const { cart, total, addToCart, removeFromCart } = useContext(CartContext);
    const { token } = useContext(UserContext);

    return (
        <div className="container my-5">
            <h2 className="text-center mb-4">🛒 Carrito de Compras</h2>
            
            {cart.length === 0 ? (
                <div className="text-center">
                    <p>Tu carrito está vacío</p>
                </div>
            ) : (
                <>
                    {cart.map((pizza) => (
                        <div key={pizza.id} className="card mb-3">
                            <div className="row g-0">
                                <div className="col-md-3">
                                    <img 
                                        src={pizza.img} 
                                        className="img-fluid rounded-start h-100" 
                                        alt={pizza.name}
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                                <div className="col-md-6">
                                    <div className="card-body">
                                        <h5 className="card-title">Pizza {pizza.name}</h5>
                                        <p className="card-text">
                                            <small className="text-muted">
                                                Ingredientes: {pizza.ingredients.join(", ")}
                                            </small>
                                        </p>
                                        <h6 className="text-success">
                                            Precio: ${pizza.price.toLocaleString()}
                                        </h6>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="card-body text-center">
                                        <p>Cantidad: <strong>{pizza.count}</strong></p>
                                        
                                        {/* Botones para aumentar y disminuir cantidad */}
                                        <div className="btn-group" role="group">
                                            <button 
                                                className="btn btn-outline-danger"
                                                onClick={() => removeFromCart(pizza.id)}
                                            >
                                                -
                                            </button>
                                            <button 
                                                className="btn btn-outline-success"
                                                onClick={() => addToCart(pizza)}
                                            >
                                                +
                                            </button>
                                        </div>
                                        
                                        <p className="mt-3">
                                            <strong>
                                                Subtotal: ${(pizza.price * pizza.count).toLocaleString()}
                                            </strong>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    
                    <div className="card bg-dark text-white">
                        <div className="card-body text-center">
                            <h4>Total: ${total.toLocaleString()}</h4>
                            
                            <button 
                                className="btn btn-success mt-3"
                                disabled={!token}
                            >
                                💳 {token ? 'Pagar' : 'Inicia sesión para pagar'}
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Cart;
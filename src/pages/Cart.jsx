import { useState } from 'react';
import { pizzaCart } from '../pizzas';

const Cart = () => {
    const [cart, setCart] = useState(pizzaCart);

    const increaseQuantity = (id) => {
        setCart(cart.map(pizza => 
            pizza.id === id 
                ? { ...pizza, count: pizza.count + 1 }
                : pizza
        ));
    };

    const decreaseQuantity = (id) => {
        const updatedCart = cart.map(pizza => 
            pizza.id === id 
                ? { ...pizza, count: pizza.count - 1 }
                : pizza
        );
        
        setCart(updatedCart.filter(pizza => pizza.count > 0));
    };

    const calculateTotal = () => {
        return cart.reduce((total, pizza) => total + (pizza.price * pizza.count), 0);
    };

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
                                                onClick={() => decreaseQuantity(pizza.id)}
                                            >
                                                -
                                            </button>
                                            <button 
                                                className="btn btn-outline-success"
                                                onClick={() => increaseQuantity(pizza.id)}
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
                            <h4>Total: ${calculateTotal().toLocaleString()}</h4>
                            
                            <button className="btn btn-success mt-3">
                                💳 Pagar
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Cart;
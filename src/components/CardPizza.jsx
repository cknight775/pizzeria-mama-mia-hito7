import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const CardPizza = ({ id, name, price, ingredients, img }) => {
    const { addToCart } = useContext(CartContext);

    const handleAddToCart = () => {
        const pizza = { id, name, price, ingredients, img };
        addToCart(pizza);
    };

    return (
        <div className="card h-100">
            <img src={img} className="card-img-top" alt={name} style={{ height: '200px', objectFit: 'cover' }} />
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">Pizza {name}</h5>
                <div className="mb-3">
                    <p className="text-muted mb-1">Ingredientes:</p>
                    <ul className="list-unstyled small">
                        {ingredients.map((ingredient, index) => (
                            <li key={index}>🍕 {ingredient}</li>
                        ))}
                    </ul>
                </div>
                <div className="mt-auto">
                    <h4 className="text-success mb-3">Precio: ${price}</h4>
                    
                    <div className="d-flex justify-content-between">
                        <Link 
                            to={`/pizza/${id}`} 
                            className="btn btn-outline-dark"
                        >
                            👀 Ver Más
                        </Link>
                        <button 
                            className="btn btn-dark" 
                            onClick={handleAddToCart}
                        >
                            🛒 Añadir
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CardPizza;
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

const Pizza = () => {
    const [pizza, setPizza] = useState({})
    const { id } = useParams()

    const getPizza = async () => {
        const response = await fetch(`http://localhost:5000/api/pizzas/${id}`)
        const data = await response.json()
        setPizza(data)
    }

    useEffect(() => {
        getPizza()
    }, [id])

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6">
                    <img 
                        src={pizza.img} 
                        alt={pizza.name}
                        className="img-fluid rounded"
                    />
                </div>
                <div className="col-md-6">
                    <h1 className="mb-3">{pizza.name}</h1>
                    <h3 className="text-success mb-3">${pizza.price}</h3>
                    
                    <h5>Descripción:</h5>
                    <p className="mb-3">{pizza.desc}</p>
                    
                    <h5>Ingredientes:</h5>
                    <ul className="list-unstyled mb-4">
                        {pizza.ingredients && pizza.ingredients.map((ingredient, index) => (
                            <li key={index} className="mb-1">
                                🍕 {ingredient}
                            </li>
                        ))}
                    </ul>
                    
                    <button className="btn btn-success btn-lg">
                        Añadir al carrito
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Pizza;
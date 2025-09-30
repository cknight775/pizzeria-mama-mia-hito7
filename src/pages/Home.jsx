import { useState, useEffect } from 'react'
import Header from '../components/Header'
import CardPizza from '../components/CardPizza'

const Home = () => {
    const [pizzas, setPizzas] = useState([])

    const getPizzas = async () => {
        const response = await fetch('http://localhost:5000/api/pizzas')
        const data = await response.json()
        setPizzas(data)
    }

    useEffect(() => {
        getPizzas()
    }, [])

    return (
        <>
            <Header />
            <div className="container-fluid my-5">
                <h2 className="text-center mb-4">Nuestras Pizzas</h2>
                <div className='row'>
                    {pizzas.map((pizza) => (
                        <div className='col-md-4 mb-4' key={pizza.id}>
                            <CardPizza
                                id={pizza.id}
                                name={pizza.name}
                                price={pizza.price}
                                ingredients={pizza.ingredients}
                                img={pizza.img}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default Home;
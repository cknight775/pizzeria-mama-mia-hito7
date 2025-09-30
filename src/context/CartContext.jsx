import { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const addToCart = (pizza) => {
    const existingPizza = cart.find(item => item.id === pizza.id);
    
    if (existingPizza) {
      setCart(cart.map(item => 
        item.id === pizza.id 
          ? { ...item, count: item.count + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...pizza, count: 1 }]);
    }
    
    setTotal(total + pizza.price);
  };

  const removeFromCart = (id) => {
    const pizzaToRemove = cart.find(item => item.id === id);
    
    if (pizzaToRemove) {
      if (pizzaToRemove.count > 1) {
        setCart(cart.map(item => 
          item.id === id 
            ? { ...item, count: item.count - 1 }
            : item
        ));
      } else {
        setCart(cart.filter(item => item.id !== id));
      }
      
      setTotal(total - pizzaToRemove.price);
    }
  };

  return (
    <CartContext.Provider 
      value={{ 
        cart, 
        total, 
        addToCart, 
        removeFromCart 
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

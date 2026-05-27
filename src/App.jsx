import Stack from '@mui/material/Stack';
import styles from './App.module.css';
import NavBar from './layouts/Navbar'
import { Outlet, useMatch } from "react-router";
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import { useState, createContext } from 'react';

export const CartContext = createContext();

function App() {
    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
        const found = cart.find(item => item.id === product.id);

        if (found) {
            const updatedCart = cart.map(item =>
                item.id === product.id ? { ...item, quantity: item.quantity + product.quantity } : item
            )
            setCart(updatedCart)
            return
        }
        setCart([...cart, product])
    };

    const updateCartItemQuantity = (cartItem, quantity) => {
        const updatedCart = cart.map(item =>
            item.id === cartItem.id ? { ...item, quantity: quantity } : item
        )
        setCart(updatedCart)
    }

    const removeItemFromCart = (cartItem) => {
        const updatedCart = cart.filter(item => item.id !== cartItem.id)
        setCart(updatedCart)
    }

    const cartCount = cart.length

    return (
        <Stack className={styles.layout}>
            <NavBar cartCount={cartCount} />
            <CartContext.Provider value={{
                cart,
                updateCartItemQuantity,
                addToCart,
                removeItemFromCart,
            }}>
                <Outlet />
            </CartContext.Provider>
        </Stack>
    )
}

export default App

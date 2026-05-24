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

    const matchHome = useMatch('/');
    const matchShop = useMatch('/shop');
    const matchCart = useMatch('/cart');

    const selectedNav = matchHome ? 0 : matchShop ? 1 : matchCart ? 2 : selectedNav;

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

    const cartCount = cart.reduce((previous, current) => previous + current.quantity, 0)

    return (
        <Stack className={styles.layout}>
            <NavBar
                value={selectedNav}
                cartCount={cartCount}
            />
            <CartContext.Provider value={{ addToCart }}>
                <Outlet />
            </CartContext.Provider>
        </Stack>
    )
}

export default App

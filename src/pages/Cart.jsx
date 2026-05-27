import { Typography } from '@mui/material';
import { CartContext } from '../App'
import { useContext } from 'react';
import CartItem from '../components/CartItem'
import styles from './Cart.module.css'

const Cart = () => {
    const { cart, removeItemFromCart } = useContext(CartContext);
    const total = cart.reduce((previous, current) => {
        return previous + (current.price * current.quantity)
    }, 0)

    return (
        <div className={styles['cart-page']}>

            <Typography
                variant="h3"
                className={styles['cart-title']}>
                Shopping Cart
            </Typography>

            <div className={styles['cart-layout']}>

                <section className={styles['cart-items']}>
                    {cart && (
                        cart.map((item) => (
                            <CartItem
                                item={item}
                                key={item.id}
                                handleRemoveClick={removeItemFromCart}
                            />
                        ))
                    )}

                    {(cart && cart.length < 1) && (
                        <Typography
                            variant="h5"
                            fontWeight="bold"
                            className={styles['empty-products']}
                        >Cart is empty.</Typography>
                    )}
                </section>

                <aside className={styles['cart-summary']}>

                    <Typography
                        variant="h6"
                        className={styles['summary-title']}>
                        Order Summary
                    </Typography>

                    <div className={styles['summary-total']}>
                        <span>Total</span>
                        <span data-testid="total-text">
                            ₱{total.toLocaleString()}
                        </span>
                    </div>

                    <button className={styles['checkout-button']}>
                        Checkout
                    </button>

                </aside>

            </div>

        </div>
    );
}

export default Cart;

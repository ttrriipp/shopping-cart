import { Typography } from "@mui/material";
import QuantityInput from "./QuantityInput";
import styles from './CartItem.module.css';
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../App";

const CartItem = ({ item, handleRemoveClick }) => {
    const { updateCartItemQuantity } = useContext(CartContext);
    const [quantity, setQuantity] = useState(item.quantity);
    const total = item.price * quantity;

    useEffect(() => {
        updateCartItemQuantity(item, quantity);
    }, [quantity])

    return (
        <div
            className={styles['cart-item']}
            data-testid="cart-item"
        >

            <img
                src={item.image}
                alt={item.title}
                className={styles['cart-item-image']}
            />

            <div className={styles['cart-item-details']}>

                <Typography
                    variant="body2"
                    className={styles['cart-item-category']}>
                    {(item.category ?? '').toLowerCase()
                        .split(' ')
                        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                        .join(' ')}
                </Typography>

                <Typography
                    variant="h6"
                    className={styles['cart-item-title']}>
                    {item.title}
                </Typography>

                <Typography
                    variant="body2"
                    className={styles['cart-item-unit-price']}>
                    ₱{item.price.toLocaleString()} each
                </Typography>

                <button
                    className={styles['remove-button']}
                    onClick={() => handleRemoveClick(item)}
                >
                    Remove
                </button>
            </div>

            <div className={styles['cart-item-side']}>

                <div className={styles['cart-item-quantity']}>
                    <span className={styles['quantity-label']}>
                        Quantity
                    </span>

                    <QuantityInput
                        value={quantity}
                        onValueChange={setQuantity}
                        min="1"
                    />
                </div>

                <div className={styles['cart-item-total']}>
                    <span className={styles['total-label']}>
                        Total
                    </span>

                    <Typography className={styles['total-price']}>
                        ₱{total.toLocaleString()}
                    </Typography>
                </div>

            </div>

        </div>
    );

}

export default CartItem;

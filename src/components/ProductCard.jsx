import { Typography } from "@mui/material";
import QuantityInput from "./QuantityInput";
import AddToCartButton from "./AddToCartButton";
import styles from './ProductCard.module.css';
import { useState } from "react";

const ProductCard = ({ product }) => {
    const [quantity, setQuantity] = useState(1);

    return (
        <div className={styles['product-card']} data-testid="product-card">
            <img src={product.image} alt={product.title} />
            <div className={styles['product-meta']}>
                <Typography
                    variant="body2"
                    gutterBottom>
                    {(product.category ?? '').toLowerCase()
                        .split(' ')
                        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                        .join(' ')}
                </Typography>
                <Typography
                    variant="body2"
                    gutterBottom>
                    ${product.price}
                </Typography>
            </div>
            <Typography
                variant="h6"
                gutterBottom
                className={styles['product-title']}
                sx={{
                    fontWeight: 'bold'
                }}>
                {product.title}
            </Typography>
            <div className={styles['product-actions']}>
                <QuantityInput
                    defaultValue="1"
                    min="1"
                    value={quantity}
                    onValueChange={setQuantity}
                    label="Quantity"
                />
                <AddToCartButton
                    product={{ ...product, quantity }}
                />
            </div>
        </div>
    );
}

export default ProductCard;

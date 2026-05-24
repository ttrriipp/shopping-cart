import { Button } from '@mui/material';
import { useContext } from 'react';
import { CartContext } from '../App';

const AddToCartButton = ({ product }) => {
    const { addToCart } = useContext(CartContext);

    return (
        <Button
            onClick={() => addToCart(product)}
            variant="contained"
            color="success"
        >Add to Cart</Button>
    );
}

export default AddToCartButton;

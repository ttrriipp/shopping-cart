import { CircularProgress, Typography } from "@mui/material";
import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";
import styles from './Shop.module.css';

const Shop = () => {
    const [products, setProducts] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDataForProducts = async () => {
            try {
                const response = await fetch(
                    `https://fakestoreapi.com/products`
                );
                if (!response.ok) {
                    throw new Error(`HTTP error: Status ${response.status}`);
                }
                let productsData = await response.json();
                setProducts(productsData);
                setError(null);
            } catch (err) {
                setError(err.message);
                setProducts(null);
            } finally {
                setLoading(false);
            }
        };

        fetchDataForProducts();
    }, []);

    return (
        <div className={styles['shop-page']}>

            <div className={styles["shop-header"]}>
                <Typography variant="h3" fontWeight="bold">Shop</Typography>
            </div>
            <div className={styles["shop-layout"]}>
                <main className={styles["shop-content"]}>
                    {loading && (
                        <CircularProgress aria-label="Loading..." />
                    )}
                    {error && <div>{error}</div>}
                    {products && (
                        <div className={styles["product-grid"]}>
                            {products.map((product) => (
                                <ProductCard
                                    data-testid="product-card"
                                    product={product}
                                    key={product.id}
                                />
                            ))}
                        </div>
                    )}
                    {(products && products.length < 1) && (
                        <Typography
                            variant="h5"
                            fontWeight="bold"
                            className={styles['empty-products']}
                        >Shop is empty.</Typography>
                    )}
                </main>
            </div>
        </div >
    );
}

export default Shop;

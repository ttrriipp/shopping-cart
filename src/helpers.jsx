const addToCart = (item, count = 1) => {
    for (let i = 0; i < count; i++) {
        setCart([...cart, item]);
    }
}

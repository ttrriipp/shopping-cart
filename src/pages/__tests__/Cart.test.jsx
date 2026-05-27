import { describe, expect, it, vi } from "vitest";
import Cart from '../Cart'
import { getByRole, render, screen } from "@testing-library/react";
import { CartContext } from "../../App";
import userEvent from "@testing-library/user-event";

vi.mock('../../components/CartItem', () => ({
    default: vi.fn(({ item }) =>
        <>
            <div data-testid="cart-item" key={item.id}>{item.title}</div>
        </>)
}
))

describe('shop page', () => {
    it('renders cart catalog with items correctly', async () => {
        const cart = [
            {
                "id": 0,
                "title": "productOne",
            },
            {
                "id": 1,
                "title": "productTwo",
            }
        ]

        render(
            <CartContext.Provider value={{ cart }}>
                <Cart />
            </CartContext.Provider>
        );

        const cartItems = await screen.findAllByTestId('cart-item');

        expect(screen.getByRole('heading', { name: /shopping cart/i }).textContent).toBe('Shopping Cart');
        expect(cartItems).toHaveLength(2);

        expect(cartItems[0].textContent).toBe('productOne');
        expect(cartItems[1].textContent).toBe('productTwo');
    });

    it('renders empty text if shop is empty', async () => {
        const cart = []

        render(
            <CartContext.Provider value={{ cart }}>
                <Cart />
            </CartContext.Provider>
        );

        const emptyProductsText = await screen.findByText("Cart is empty.");

        expect(emptyProductsText).toBeInTheDocument;

    })

    it('renders correct total of the items', async () => {
        const cart = [
            {
                "id": 0,
                "title": "productOne",
                "price": 69,
                "quantity": 2
            },
            {
                "id": 1,
                "title": "productTwo",
                "price": 69,
                "quantity": 1
            }
        ]

        const total = cart.reduce((previous, current) => {
            return previous + (current.price * current.quantity)
        }, 0)

        render(
            <CartContext.Provider value={{ cart }}>
                <Cart />
            </CartContext.Provider>
        );

        const totalText = await screen.findByTestId('total-text');

        expect(totalText.textContent).toMatch(total.toString());
    });

    describe('remove item action', () => {
        it('removes item correctly', async () => {
            const { default: CartItem } = await vi.importActual('../../components/CartItem');
            const { default: MockedCartItem } = await import('../../components/CartItem');
            MockedCartItem.mockImplementation(CartItem);
            const user = userEvent.setup()

            const cart = [
                {
                    "id": 0,
                    "title": "productOne",
                    "price": 69,
                    "quantity": 2
                },
                {
                    "id": 1,
                    "title": "productTwo",
                    "price": 68,
                    "quantity": 1
                }
            ]

            const updateCartItemQuantity = vi.fn()

            const removeItemFromCart = (cartItem) => {
                const index = cart.indexOf(cartItem);

                if (index > -1) {
                    cart.splice(index, 1);
                }
            }

            render(
                <CartContext.Provider value={{ cart, updateCartItemQuantity, removeItemFromCart }}>
                    <Cart />
                </CartContext.Provider>
            );

            const items = await screen.findAllByTestId('cart-item')

            await user.click(getByRole(items[0], 'button', { name: /remove/i }))

            const removedItem = screen.queryAllByTestId('child-comp')[0];

            expect(removedItem).toBeNull;
        })
    })

})

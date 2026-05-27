import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CartItem from '../CartItem'
import userEvent from "@testing-library/user-event";

describe('cart item', () => {
    it('renders correctly', () => {
        const cartItem = {
            image: "http://example.com/",
            title: "item",
            price: 69,
            category: "cool",
            quantity: 2,
        }

        const itemTotal = `₱${(cartItem.price * cartItem.quantity).toLocaleString()}`;

        const price = `₱${cartItem.price.toLocaleString()} each`

        render(<CartItem item={cartItem} />);

        expect(screen.getByAltText(cartItem.title).src).toBe(cartItem.image);
        expect(screen.getByText(cartItem.category)).toBeInTheDocument();
        expect(screen.getByText(price)).toBeInTheDocument();
        expect(screen.getByText(cartItem.title)).toBeInTheDocument();
        expect(screen.getByRole('textbox')).toHaveValue(cartItem.quantity.toString());
        expect(screen.getByText(itemTotal)).toBeInTheDocument();
    })

    it('renders correct total in realtime when quatity is adjusted', async () => {
        const user = userEvent.setup();

        const cartItem = {
            image: "http://example.com/",
            title: "item",
            price: 69,
            category: "cool",
            quantity: 2,
        }

        render(<CartItem item={cartItem} />);

        let expectedTotal = ('₱207').toLocaleString();
        await user.click(screen.getByLabelText('Increase'));
        expect(screen.getByText(expectedTotal)).toBeInTheDocument();

        await user.click(screen.getByLabelText('Increase'));
        expectedTotal = ('₱276').toLocaleString();
        expect(screen.getByText(expectedTotal)).toBeInTheDocument();
    })
})

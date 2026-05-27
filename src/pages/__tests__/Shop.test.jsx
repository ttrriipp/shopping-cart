import { describe, expect, it, vi } from 'vitest';
import Shop from '../Shop';
import { render, screen } from '@testing-library/react';

vi.mock('../../components/ProductCard', () => ({
    default: ({ product }) =>
        <>
            <div data-testid="product-card" key={product.id}>{product.title}</div>
        </>
}
))


describe('shop page', () => {
    it('renders the heading', () => {
        render(<Shop />);

        expect(screen.getByRole('heading', { name: /shop/i }).textContent).toBe('Shop');
    });

    it('renders the cards correctly', async () => {
        const products = [
            {
                "title": "productOne",
            },
            {
                "title": "productTwo",
            },
            {
                "title": "productThree",
            }
        ]

        window.fetch = vi.fn(() => {
            return Promise.resolve({
                ok: true,
                json: () => Promise.resolve(products),
            });
        });
        render(<Shop />);

        const cards = await screen.findAllByTestId('product-card');

        expect(cards).toHaveLength(3);
        expect(cards[0].textContent).toBe('productOne');
        expect(cards[1].textContent).toBe('productTwo');
        expect(cards[2].textContent).toBe('productThree');
    });

    it('renders empty text if shop is empty', async () => {
        const products = []

        window.fetch = vi.fn(() => {
            return Promise.resolve({
                ok: true,
                json: () => Promise.resolve(products),
            });
        });

        render(<Shop />);

        const emptyProductsText = await screen.findByText("Shop is empty.");

        expect(emptyProductsText).toBeInTheDocument;
    });

})

import { describe, it, expect, vi, afterEach } from 'vitest';
import { findAllByTestId, getByRole, render, screen } from "@testing-library/react";
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from './routes';

afterEach(() => {
    vi.restoreAllMocks();
});

describe('app navigation', () => {
    describe('navbar', () => {
        it('navigates correctly', async () => {
            const router = createMemoryRouter(routes)
            const user = userEvent.setup();
            render(<RouterProvider router={router} />);

            const homeNavButton = screen.getByRole('tab', { name: /home/i });
            await user.click(homeNavButton);
            expect(screen.getByRole('button', { name: /shop now/i })).toBeInTheDocument();

            const shopNavButton = screen.getByRole('tab', { name: /shop/i });
            await user.click(shopNavButton);
            expect(screen.getByRole('heading', { name: /shop/i })).toBeInTheDocument();

            const cartNavButton = screen.getByRole('tab', { name: /cart/i });
            await user.click(cartNavButton);
            expect(screen.getByRole('heading', { name: /shopping cart/i })).toBeInTheDocument();
        });
    });

    describe('home cta button', () => {
        it('redirects to shop', async () => {
            const router = createMemoryRouter(routes)
            const user = userEvent.setup();
            render(<RouterProvider router={router} />);

            const ctaButton = screen.getByRole('button', { name: /shop now/i });
            await user.click(ctaButton);
            expect(screen.getByRole('heading', { name: 'Shop' })).toBeInTheDocument();
        })
    })
});

// test adding to cart
describe('add to cart action', () => {
    describe('reflects in the navbar', () => {
        afterEach(() => vi.restoreAllMocks())
        it('adds single item', async () => {
            // real time number in the cart nav
            const products = [
                {
                    id: 0,
                    "title": "productOne",
                },
                {
                    id: 1,
                    "title": "productTwo",
                },
                {
                    id: 2,
                    "title": "productThree",
                }
            ]

            window.fetch = vi.fn(() => {
                return Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve(products),
                });
            });
            const router = createMemoryRouter(routes)
            const user = userEvent.setup();

            render(<RouterProvider router={router} />);

            const shopNavButton = screen.getByRole('tab', { name: /shop/i });
            await user.click(shopNavButton);


            const cards = await screen.findAllByTestId('product-card');
            const firstCardButton = getByRole(cards[0], 'button', { name: 'Add to Cart' });

            await user.click(firstCardButton)

            const cartNav = screen.getByRole('tab', { name: /cart/i });
            expect(cartNav.textContent).toMatch(/(1)/);
        })

        it('adds multiple item', async () => {
            const products = [
                {
                    id: 0,
                    "title": "productOne",
                },
                {
                    id: 1,
                    "title": "productTwo",
                },
                {
                    id: 2,
                    "title": "productThree",
                }
            ]

            window.fetch = vi.fn(() => {
                return Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve(products),
                });
            });

            const router = createMemoryRouter(routes)
            const user = userEvent.setup();
            render(<RouterProvider router={router} />);

            const shopNavButton = screen.getByRole('tab', { name: /shop/i });
            await user.click(shopNavButton);


            const cards = await screen.findAllByTestId('product-card');
            const firstCardButton = getByRole(cards[0], 'button', { name: 'Add to Cart' });
            const secondCardButton = getByRole(cards[1], 'button', { name: 'Add to Cart' });

            await user.click(firstCardButton)
            await user.click(secondCardButton)
            const cartNav = screen.getByRole('tab', { name: /cart/i });
            expect(cartNav.textContent).toMatch(/(2)/);
        })

        it('adds multiple counts of the same item', async () => {
            const products = [
                {
                    "id": 0,
                    "title": "productOne",
                    "price": 100,
                    "image": "test.jpg",
                    "category": "test",
                },
            ]

            window.fetch = vi.fn(() => {
                return Promise.resolve({
                    ok: true,
                    json: () => Promise.resolve(products),
                });
            });

            const router = createMemoryRouter(routes)
            const user = userEvent.setup();
            render(<RouterProvider router={router} />);

            const shopNavButton = screen.getByRole('tab', { name: /shop/i });
            await user.click(shopNavButton);

            const cards = await screen.findAllByTestId('product-card');

            // get the first card quantity input then add to cart
            const firstCardButton = getByRole(cards[0], 'button', { name: 'Add to Cart' });
            const quantittyInput = getByRole(cards[0], 'textbox')

            await user.clear(quantittyInput)
            await user.type(quantittyInput, '2')

            await user.click(firstCardButton);

            const cartNavButton = screen.getByRole('tab', { name: 'Cart(1)' });
            await user.click(cartNavButton);

            const itemQuantity = screen.getByRole('textbox');

            expect(itemQuantity).toHaveValue('2');
        })
    })
})


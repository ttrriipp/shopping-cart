import { describe, it, expect } from 'vitest';
import { render, screen } from "@testing-library/react";
import App from "./App";
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from './routes';

const router = createMemoryRouter(routes)

describe('App navigation', () => {
    describe('navbar', () => {
        it('navigates correctly', async () => {
            const user = userEvent.setup();
            render(
                <RouterProvider router={router} >
                    <App />
                </RouterProvider>
            );

            const homeNavButton = screen.getByRole('tab', { name: /home/i });
            await user.click(homeNavButton);
            expect(screen.getByRole('button', { name: /shop now/i })).toBeInTheDocument();
        })
    })

});

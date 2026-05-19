import NavBar from "../Navbar";
import { describe, it, expect } from 'vitest';
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from '../../routes';

const router = createMemoryRouter(routes)

describe('Navbar component', () => {
    it('renders correctly with 3 tabs', () => {
        render(
            <>
                <RouterProvider router={router} >
                    <NavBar />
                </RouterProvider>
            </>
        );

        expect(screen.getByRole("tab", { name: /home/i })).toBeInTheDocument();
        expect(screen.getByRole("tab", { name: /shop/i })).toBeInTheDocument();
        expect(screen.getByRole("tab", { name: /cart/i })).toBeInTheDocument();
    });
})

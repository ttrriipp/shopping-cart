import Home from "../Home";
import { describe, it, expect } from 'vitest';
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from '../../routes'

const router = createMemoryRouter(routes)

describe('Home Page', () => {
    it('renders correctly', () => {
        render(
            <RouterProvider router={router} >
                <Home />
            </RouterProvider>
        );

        expect(screen.getByRole("img")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Photos provided by Pexels" })).toBeInTheDocument();
        expect(screen.getByRole("heading", { name: "Welcome to Shopeeps" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Shop now" })).toBeInTheDocument();
    });
})

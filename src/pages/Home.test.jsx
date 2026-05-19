import Home from "./Home";
import { describe, it, expect } from 'vitest';
import { render, screen } from "@testing-library/react";

// home test:
// - has hero image
// - has hero text
// - has cta button
// 	- navigates to shop
describe('Home Page', () => {
    it('renders correctly', () => {
        render(<Home />);

        expect(screen.getByRole("img")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Photos provided by Pexels" })).toBeInTheDocument();
        expect(screen.getByRole("heading", { name: "Welcome to Shopeeps" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Shop now" })).toBeInTheDocument();
    });
})

// 
// describe('CTA Button', () =>
//     it('navigates to shop', () => {
//         // test routing
//         // render shop
//
//     })
// })

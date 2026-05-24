import { describe, expect, it } from "vitest";
import ProductCard from "../ProductCard";
import { render, screen } from "@testing-library/react";

describe('product card', () => {
    it('renders correctly', () => {
        const product = {
            imageUrl: "http://example.com/",
            title: "item",
            price: "69",
            category: "cool",
        }

        render(<ProductCard product={product} />);

        // renders the correct product image
        expect(screen.getByAltText('product image').src).toBe(product.imageUrl);
        // renders the correct category 
        expect(screen.getByText(product.category)).toBeInTheDocument();
        // renders the correct price 
        expect(screen.getByText(product.price)).toBeInTheDocument();
        // renders the correct title 
        expect(screen.getByText(product.title)).toBeInTheDocument();
    })
})

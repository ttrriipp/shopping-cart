import { describe, expect, it } from "vitest";
import QuantityInput from "../QuantityInput";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";

function TestWrapper() {
    const [value, setValue] = useState(1);

    return (
        <QuantityInput
            value={value}
            onValueChange={setValue}
        />
    );
}

describe('quantity input', () => {
    it('renders with initial value', () => {
        render(
            <QuantityInput
                label="Quantity"
                value={5}
            />
        );

        expect(screen.getByText('Quantity')).toBeInTheDocument();
        expect(screen.getByRole('textbox')).toHaveValue('5');
    })

    it('renders correctly what is typed', async () => {
        const user = userEvent.setup();
        render(<QuantityInput />);

        const quantittyInput = screen.getByRole('textbox');
        await user.clear(quantittyInput);
        await user.type(quantittyInput, '2');

        expect(quantittyInput).toHaveValue('2');
    })
    it('updates controlled value', async () => {
        const user = userEvent.setup();

        render(<TestWrapper />);

        await user.click(screen.getByLabelText('Increase'));

        expect(screen.getByRole('textbox')).toHaveValue('2');
    });

    it('updates controlled value with type', async () => {
        const user = userEvent.setup();

        render(<TestWrapper />);

        await user.clear(screen.getByRole('textbox'));
        await user.type(screen.getByRole('textbox'), '2');

        expect(screen.getByRole('textbox')).toHaveValue('2');
    });
})

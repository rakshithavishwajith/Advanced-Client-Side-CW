
import type { ButtonHTMLAttributes } from "react";

interface ButtonProperties extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "danger" | "secondary";
}

function Button({
    variant = "primary",
    className = "",
    type = "button",
    children,
    ...properties
}: ButtonProperties) {
    return (
        <button
            {...properties}
            type={type}
            className={`button button-${variant} ${className}`}
        >
            {children}
        </button>
    );
}

export default Button;

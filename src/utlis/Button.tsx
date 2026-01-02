import React from "react";
import clsx from "clsx";

type ButtonProps = {
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "outline";
    size?: "sm" | "md";
    className?: string;
    onClick?: () => void;
    type?: "button" | "submit";
    disabled?: boolean;
};

const Button = ({
    children,
    variant = "primary",
    size = "md",
    className,
    onClick,
    type = "button",
    disabled = false,
}: ButtonProps) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={clsx(
                "rounded font-semibold transition-all duration-200",
                "focus:outline-none focus:ring-2 focus:ring-red-500",
                {
                    // Variants
                    "bg-purple-500 text-white hover:bg-purple-600 border-0 border-red-500":
                        variant === "primary",

                    "bg-red-100 text-black hover:bg-red-200 border-0 border-red-300":
                        variant === "secondary",

                    "bg-transparent text-black hover:bg-gray-100 border-0 border-gray-300":
                        variant === "outline",
                },
                {
                    // Sizes
                    "px-3 py-1 text-sm": size === "md",
                    "px-3 py-1 text-xs": size === "sm",
                },
                disabled && "opacity-50 cursor-not-allowed",
                className
            )}
        >
            {children}
        </button>
    );
};

export default Button;

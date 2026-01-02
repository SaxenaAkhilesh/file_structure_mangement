import React from "react";
import clsx from "clsx";

type DialogProps = {
    open: boolean;
    onClose?: () => void;
    children: React.ReactNode;
    className?: string;
};

const Dialog = ({ open, onClose, children, className }: DialogProps) => {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/70"
                onClick={onClose}
            />

            {/* Dialog Container */}
            <div
                className={clsx(
                    "relative z-10 rounded-lg bg-white shadow-lg",
                    className
                )}
            >
                {children}
            </div>
        </div>
    );
};

export default Dialog;

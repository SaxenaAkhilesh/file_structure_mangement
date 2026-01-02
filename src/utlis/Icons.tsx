
import clsx from "clsx";

type IconProps = {
    children: React.ReactNode;
    size?: number;
    color?: string;
    className?: string;
};


const Icons = ({ children, size = 12, color = "white", className }: IconProps) => {

    return (
        <span
            className={clsx(
                "inline-flex items-center justify-center leading-none",
                `text-[${size}px]`,
                color,
                className
            )}
            style={{ fontSize: size, color }}
        >
            {children}
        </span>
    )
}

export default Icons
import { ErrorMessage } from "@hookform/error-message";
import { useController } from "react-hook-form";
import type { Control, UseControllerProps } from "react-hook-form";
import { cn } from "@/lib/utils";

interface InputProps
    extends UseControllerProps,
        Omit<React.InputHTMLAttributes<HTMLInputElement>, "name" | "defaultValue"> {
    label?: string;
    type?: string;
    asterik?: boolean;
    icon?: any;
    className?: string;
    control: Control<any>;
    iconPosition?: "left" | "right";
}

const errorStyle = `ring ring-destructive border-none focus:ring focus:ring-destructive`;

export default function TextField(props: InputProps) {
    const {
        field: { onChange, onBlur, value },
        fieldState: { isTouched },
        formState: { errors },
    } = useController(props);

    const {
        type = "text",
        name,
        label = "",
        asterik = false,
        icon = "",
        className = "",
        iconPosition = "left",
        ...others
    } = props;

    const hasError = !!errors[name]?.message;

    const baseClass = cn(
        `input-control`,
        "placeholder:text-sm placeholder:text-gray-400 placeholder:font-light",
        icon && iconPosition === "left" && "pl-9",
        icon && iconPosition === "right" && "pr-9",
        isTouched && hasError && errorStyle,
        hasError && errorStyle,
        className
    );

    return (
        <>
            {label && (
                <label htmlFor="username" className="input-label">
                    {asterik && <span className="mr-1.5 text-[#DB1813]">*</span>}
                    {label}
                </label>
            )}
            <div className="relative">
                {icon && (
                    <div
                        className={cn(
                            "pointer-events-none absolute inset-y-0 flex items-center px-2.5",
                            iconPosition === "left" && "left-0",
                            iconPosition === "right" && "right-0"
                        )}
                    >
                        <span>{icon}</span>
                    </div>
                )}
                <input
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    className={baseClass}
                    // autoComplete="off"
                    {...others}
                />
            </div>
            <ErrorMessage
                errors={errors}
                name={name}
                render={({ message }) => (
                    <p className="mt-1 text-sm text-red-500">{message}</p>
                )}
            />
        </>
    );
}

export function TextField2(props: InputProps) {
    const {
        field: { onChange, onBlur, value },
        fieldState: { isTouched },
        formState: { errors },
    } = useController(props);

    const {
        type = "text",
        name,
        label = "",
        asterik = false,
        icon = "",
        className = "",
        iconPosition = "left",
        ...others
    } = props;

    const hasError = !!errors[name]?.message;

    const baseClass = cn(
        `input-control`,
        "placeholder:text-sm placeholder:text-gray-400 placeholder:font-light",
        icon && iconPosition === "left" && "pl-9",
        icon && iconPosition === "right" && "pr-9",
        isTouched && hasError && errorStyle,
        hasError && errorStyle,
        className
    );

    return (
        <>
            {label && (
                <label htmlFor="username" className="input-label">
                    {asterik && <span className="mr-1.5 text-[#DB1813]">*</span>}
                    {label}
                </label>
            )}
            <div className="relative">
                {icon && (
                    <div
                        className={cn(
                            "pointer-events-none absolute inset-y-0 flex items-center px-2.5",
                            iconPosition === "left" && "left-0",
                            iconPosition === "right" && "right-0"
                        )}
                    >
                        <span>{icon}</span>
                    </div>
                )}
                <input
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    className={baseClass}
                    // autoComplete="off"
                    {...others}
                />
                <div
                    className={cn(
                        "absolute left-0 m-0 border-none break-all outline-none",
                        {
                            "top-full": hasError, // Position error message below input
                            "text-sm text-red-500": true, // Style error message
                        }
                    )}
                >
                    <ErrorMessage
                        errors={errors}
                        name={name}
                        render={({ message }) => message && <p className="">{message}</p>}
                    />
                </div>
            </div>
            {/* <ErrorMessage
                errors={errors}
                name={name}
                render={({ message }) => (
                    <p className="mt-1 text-sm text-red-500">{message}</p>
                )}
            /> */}
        </>
    );
}

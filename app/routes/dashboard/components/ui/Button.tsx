// src/components/ui/Button.tsx
import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "action" | "success" | "destructive" | "ghost";
  size?: "sm" | "md" | "lg" | "icon";
};

export const Button: React.FC<ButtonProps> = ({
  children,
  className = "",
  variant = "default",
  size = "md",
  ...props
}) => {
  const base = "rounded font-medium transition cursor-pointer";

  // Variantes couleurs
  const variantStyles =
    variant === "default"
      ? "bg-blue-600 text-white hover:bg-blue-700"
      : variant === "outline"
        ? "border border-blue-600 text-blue-600 hover:bg-blue-50"
        : variant === "action"
          ? "text-black hover:bg-gray-100"
          : variant === "success"
            ? "bg-green-100 text-green-700 hover:bg-green-200"
            : variant === "destructive"
              ? "bg-red-100 text-red-700 hover:bg-red-200"
              : "text-gray-600 hover:bg-gray-100"; // ghost

  // Tailles
  const sizeStyles =
    size === "sm"
      ? "px-2 py-1 text-sm"
      : size === "lg"
        ? "px-5 py-3 text-lg"
        : size === "icon"
          ? "p-2 flex items-center justify-center"
          : "px-4 py-2 text-base";

  return (
    <button
      className={`${base} ${variantStyles} ${sizeStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

// src/components/ui/Textarea.tsx
import React from "react";

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  icon?: React.ReactNode;
};

export const Textarea: React.FC<TextareaProps> = ({ className = "", icon, ...props }) => {
  return (
    <div className="relative">
      <textarea
        className={`w-full border border-gray-300 rounded px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${className}`}
        {...props}
      />
      {icon && (
        <span className="absolute right-3 top-3 text-gray-400 pointer-events-none">
          {icon}
        </span>
      )}
    </div>
  );
};

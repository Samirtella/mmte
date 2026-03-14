// src/components/ui/Select.tsx
import * as Select from "@radix-ui/react-select";
import { ChevronDownIcon, CheckIcon } from "@radix-ui/react-icons";
import React from "react";

type SelectOption = {
  label: string;
  value: string;
};

interface SelectProps {
  value: string;
  onValueChange: (val: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string; // Ajout de la prop className
}

export const CustomSelect: React.FC<SelectProps> = ({
  value,
  onValueChange,
  options,
  placeholder = "Sélectionner...",
  className = "", // Valeur par défaut
}) => {
  return (
    <Select.Root value={value} onValueChange={onValueChange}>
      <Select.Trigger 
        className={`text-black inline-flex items-center justify-between bg-white border border-gray-300 rounded px-3 py-2 pr-10 w-full text-sm cursor-pointer ${className}`}
      >
        <Select.Value placeholder={placeholder} />
        <Select.Icon>
          <ChevronDownIcon />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content className="text-black bg-white border rounded shadow-md z-50">
          <Select.Viewport className="p-1">
            {options.map((option) => (
              <Select.Item
                key={option.value}
                value={option.value}
                className="text-black px-3 py-2 hover:bg-blue-100 cursor-pointer flex items-center justify-between text-sm rounded"
              >
                <Select.ItemText>{option.label}</Select.ItemText>
                <Select.ItemIndicator>
                  <CheckIcon />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
};
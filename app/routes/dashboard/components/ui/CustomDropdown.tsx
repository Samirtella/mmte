// src/components/ui/CustomDropdown.tsx
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import type { ReactNode } from "react";
 
type DropdownItem = {
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
    className?: string; // Permet de personnaliser l'apparence de chaque item
};

type CustomDropdownProps = {
  trigger: ReactNode; // On peut passer un bouton, une icône, ...
  items: DropdownItem[];
  align?: "start" | "center" | "end"; // option de placement
};

export function CustomDropdown({ trigger, items, align = "end" }: CustomDropdownProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild className="cursor-pointer">
        {trigger}
      </DropdownMenu.Trigger>

      <DropdownMenu.Content
        align={align}
        sideOffset={5}
        className="text-black min-w-[160px] rounded  bg-white p-1 shadow-lg border border-gray-200"
      >
        {items.map((item, idx) => (
          <DropdownMenu.Item
            key={idx}
            onClick={item.onClick}
            className={`flex items-center gap-2 px-3 py-2   text-sm cursor-pointer hover:bg-gray-100 ${item.className ?? ""}`}
          >
            {item.icon && <span className="w-4 h-4">{item.icon}</span>}
            <span>{item.label}</span>
          </DropdownMenu.Item>
        ))}
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}

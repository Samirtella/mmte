// src/components/ui/InputDate.tsx
import React, { useState, useRef, useEffect } from "react";
import { CalendarIcon } from "@radix-ui/react-icons";

interface InputDateProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const InputDate: React.FC<InputDateProps> = ({
  value,
  onChange,
  placeholder = "JJ/MM/AAAA",
  className = "",
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [displayValue, setDisplayValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);

  // Synchroniser la valeur d'affichage avec la valeur props
  useEffect(() => {
    setDisplayValue(value);
  }, [value]);

  // Formater la date pour l'input natif (YYYY-MM-DD)
  const formatToNativeDate = (dateString: string): string => {
    if (!dateString) return "";

    // Si la date est déjà au format YYYY-MM-DD
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
      return dateString;
    }

    // Si la date est au format JJ/MM/AAAA
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) {
      const [day, month, year] = dateString.split('/');
      return `${year}-${month}-${day}`;
    }

    return "";
  };

  // Convertir en format d'affichage (JJ/MM/AAAA)
  const formatToDisplay = (dateString: string): string => {
    if (!dateString) return "";

    // Si c'est déjà au format JJ/MM/AAAA
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) {
      return dateString;
    }

    // Si c'est au format YYYY-MM-DD (valeur input date)
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
      const [year, month, day] = dateString.split('-');
      return `${day}/${month}/${year}`;
    }

    return dateString;
  };

  // Validation du format de date
  const isValidDate = (dateString: string): boolean => {
    return /^\d{2}\/\d{2}\/\d{4}$/.test(dateString);
  };

  // Gestion du changement de valeur
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = e.target.value;

    // Formater automatiquement pendant la saisie
    if (newValue.length === 2 || newValue.length === 5) {
      newValue += '/';
    }

    // Limiter la longueur
    if (newValue.length <= 10) {
      setDisplayValue(newValue);

      // Si la date est complète et valide, la transmettre
      if (newValue.length === 10 && isValidDate(newValue)) {
        onChange(newValue);
      }
    }
  };

  // Gestion de la perte de focus
  const handleBlur = () => {
    setIsFocused(false);

    // Si la valeur n'est pas valide, réinitialiser ou garder selon le cas
    if (displayValue && !isValidDate(displayValue)) {
      setDisplayValue(value); // Revenir à la dernière valeur valide
    } else if (isValidDate(displayValue)) {
      onChange(displayValue);
    }
  };

  // Ouvrir le sélecteur de date natif
  const openDatePicker = () => {
    if (dateInputRef.current) {
      dateInputRef.current.showPicker();
    }
  };

  // Gestion du changement via le sélecteur natif
  const handleNativeDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nativeValue = e.target.value;
    if (nativeValue) {
      const formattedValue = formatToDisplay(nativeValue);
      setDisplayValue(formattedValue);
      onChange(formattedValue);
    }
  };

  return (
    <div className="relative z-0">
      {/* Bouton calendrier */}
      <button
        type="button"
        onClick={openDatePicker}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 z-10"
      >
        <CalendarIcon className="w-5 h-5" />
      </button>

      {/* Input visible */}
      <input
        ref={inputRef}
        type="text"
        value={displayValue}
        onChange={handleInputChange}
        onFocus={() => setIsFocused(true)}
        onBlur={handleBlur}
        placeholder={placeholder}
        className={`text-black w-full border border-gray-300 rounded px-3 py-2 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
        style={{ paddingLeft: '2.5rem' }} // Ajustement pour l'icône à gauche
      />

      {/* Input date natif masqué pour le sélecteur */}
      <input
        ref={dateInputRef}
        type="date"
        value={formatToNativeDate(value)}
        onChange={handleNativeDateChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        style={{ zIndex: 2 }}
        title="Ouvrir le sélecteur de date"
      />
    </div>
  );
};
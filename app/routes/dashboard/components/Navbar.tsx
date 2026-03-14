import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  HomeIcon,
  BellIcon,
  PersonIcon,
  ChevronDownIcon, // Ajout de l'icône
} from "@radix-ui/react-icons";

interface NavbarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
}

export default function Navbar({ isSidebarOpen, setIsSidebarOpen }: NavbarProps) {
  console.log("Navbar render, isSidebarOpen:", isSidebarOpen, "setIsSidebarOpen:", typeof setIsSidebarOpen);

  return (
    <header className="flex justify-between bg-white items-center mb-4 p-5 ">
      <div className="flex items-center space-x-2">
        <button
          onClick={() => {
            console.log("Flèche gauche cliquée, isSidebarOpen avant:", isSidebarOpen);
            setIsSidebarOpen(false);
            console.log("Flèche gauche cliquée, isSidebarOpen après:", false);
          }}
          className="text-gray-500 hover:text-gray-700"
          aria-label="Fermer la barre latérale"
        >
          <ArrowLeftIcon className="h-6 w-6" />
        </button>
        <button
          onClick={() => {
            console.log("Flèche droite cliquée, isSidebarOpen avant:", isSidebarOpen);
            setIsSidebarOpen(true);
            console.log("Flèche droite cliquée, isSidebarOpen après:", true);
          }}
          className="text-gray-500 hover:text-gray-700"
          aria-label="Ouvrir la barre latérale"
        >
          <ArrowRightIcon className="h-6 w-6" />
        </button>
        <span className="flex items-center bg-gray-200 text-gray-600 rounded-lg p-1 space-x-1">
          <HomeIcon className="w-5 h-5" />
          <span>Tableau de bord</span>
        </span>
      </div>
      <div className="flex items-center space-x-4">
        <BellIcon className="w-5 h-5 text-gray-500" />
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button className="flex items-center space-x-2">
              <PersonIcon className="w-5 h-5" />
              <div>
                <span className="block text-sm font-medium text-gray-700">
                  Administrateur
                </span>
                <span className="block text-xs text-gray-500">
                  admin@email.com
                </span>
              </div>
              <ChevronDownIcon className="w-4 h-4 text-gray-500" />
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content
              className="bg-white shadow-md rounded-md p-2 min-w-[150px]"
              sideOffset={5}
            >
              <DropdownMenu.Item className="text-black p-2 hover:bg-gray-100 cursor-pointer">
                Profil
              </DropdownMenu.Item>
              <DropdownMenu.Item className="text-black p-2 hover:bg-gray-100 cursor-pointer">
                Paramètres
              </DropdownMenu.Item>
              <DropdownMenu.Item className="text-black p-2 hover:bg-gray-100 cursor-pointer">
                Déconnexion
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>
    </header>
  );
}
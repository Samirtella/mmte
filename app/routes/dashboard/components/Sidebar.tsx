import {
  DashboardIcon,
  FileIcon,
  GroupIcon,
  CubeIcon,
  PersonIcon,
  FileTextIcon,
  RocketIcon,
  DownloadIcon,
  GlobeIcon,
  Cross2Icon,
  Link1Icon,

} from "@radix-ui/react-icons";
import { PartnersIcon } from "./icons/PartnersIcon";
import { NavLink } from "react-router";
import path from "path";

interface SidebarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (value: boolean) => void;
}

export default function Sidebar({ isSidebarOpen, setIsSidebarOpen }: SidebarProps) {
  console.log("Sidebar render, isSidebarOpen:", isSidebarOpen, "setIsSidebarOpen défini:", !!setIsSidebarOpen);

  const menuItems = [
    { icon: <DashboardIcon className="w-5 h-5" />, label: "Tableau de bord", path: "/admin-dashboard" },
    { icon: <FileIcon className="w-5 h-5" />, label: "Agrément", path: "/admin-agrement" },
    { icon: <PartnersIcon className="w-7 h-7" />, label: "Partenaire", path: "/admin-partenaire" },
    { icon: <CubeIcon className="w-5 h-5" />, label: "Douanes", path: "/admin-douanes" },
    { icon: <PersonIcon className="w-5 h-5" />, label: "Propriétaire" },
    { icon: <FileTextIcon className="w-5 h-5" />, label: "Manifeste" },
    { icon: <RocketIcon className="w-5 h-5" />, label: "Chassis" },
    { icon: <DownloadIcon className="w-5 h-5" />, label: "Extraction" },
    { icon: <GlobeIcon className="w-5 h-5" />, label: "Pays" },
  ];

  const handleCloseClick = () => {
    console.log("Clic sur Cross2Icon détecté, isSidebarOpen avant:", isSidebarOpen);
    if (setIsSidebarOpen) {
      setIsSidebarOpen(false);
      console.log("Clic sur Cross2Icon détecté, isSidebarOpen après:", false);
    } else {
      console.error("Erreur : setIsSidebarOpen n'est pas défini dans Sidebar");
    }
  };

  return (
    <>
      {/* Overlay en mode mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-30 z-40 md:hidden"
        />
      )}
      <aside
        className={`
          bg-blue-800 text-white p-4 transition-all duration-300
          fixed top-0 left-0 h-full w-64
          md:static md:w-64 md:h-auto
          ${isSidebarOpen ? "block" : "hidden"}
          z-50
        `}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="h-8 w-8 mr-2 flex items-center justify-center text-gray-600 bg-[url('/images/Logo_douanes_beninoises.png')] bg-cover bg-no-repeat bg-center ">

            </div>
            <span className="text-sm">Direction Générale des Douanes du Bénin</span>
          </div>
          {/* Bouton de fermeture en mode mobile */}
          <button
            className="text-white md:hidden p-2 hover:bg-blue-700 rounded"
            onClick={handleCloseClick}
            aria-label="Fermer la Sidebar"
          >
            <Cross2Icon className="w-6 h-6" />
          </button>
        </div>
        <nav>
          <ul className="space-y-2">
            {menuItems.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.path || "#"}
                  className="flex items-center text-white hover:text-blue-300 py-2 px-4 rounded"
                >
                  {item.icon}
                  <span className="ml-2">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
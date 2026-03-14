import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import { Outlet } from "react-router";


export default function Layout() {
  // Initialiser isSidebarOpen : false sur mobile (< 768px), true sur desktop
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    // Vérifier si window est défini (éviter erreurs SSR)
    if (typeof window !== "undefined") {
      const isDesktop = window.matchMedia("(min-width: 768px)").matches;
      console.log("Initialisation isSidebarOpen, window.innerWidth:", window.innerWidth, "isDesktop:", isDesktop);
      return isDesktop;
    }
    // Par défaut, fermé en cas d'incertitude (par exemple, SSR)
    return false;
  });

  // Mettre à jour isSidebarOpen lors du redimensionnement
  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleResize = () => {
      const isDesktop = mediaQuery.matches;
      console.log("Media query changed, min-width >= 768px:", isDesktop, "window.innerWidth:", window.innerWidth);
      setIsSidebarOpen(isDesktop);
    };

    mediaQuery.addEventListener("change", handleResize);
    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

  console.log("Layout render, isSidebarOpen:", isSidebarOpen);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-white  ">
      <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
      <div className="flex-1 max-w-full overflow-x-hidden">
        <Navbar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
        <div className="max-w-full">
          {/* contenus enfant  */}
          <Outlet />
        </div>
      </div>
    </div>
  );
}
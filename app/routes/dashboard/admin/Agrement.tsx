import {
    InfoCircledIcon,
    MagnifyingGlassIcon,
} from "@radix-ui/react-icons";
import React, { useState } from "react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { CustomSelect } from "../components/ui/Select";
import { AddAgrementModal } from "../components/modal/AddAgrementModal";
import { useNavigate } from "react-router";

type TypeAgrement = {
    id: number;
    exploitant: string;
    numero: string;
    regime: string;
    site?: string;
    statut: "Actif" | "Désactivé";
    expiration: string; // format JJ/MM/AAAA
    detail: number;
};

const AgrementData: TypeAgrement[] = [
    {
        id: 1,
        exploitant: "Puma Energie Bénin SA",
        numero: "PVBJB03PEB02",
        regime: "Entrepôt Hydrocarbure",
        site: "Site 1 ( Port )",
        statut: "Désactivé",
        expiration: "13/04/2025",
        detail: 1,
    },
    {
        id: 2,
        exploitant: "Parc TRADER",
        numero: "BJB01PVO20180100",
        regime: "Mad Roulant",
        statut: "Actif",
        expiration: "13/04/2025",
        detail: 1,
    },
    {
        id: 3,
        exploitant: "Tac de Zongo",
        numero: "BJB01PVO20180100",
        regime: "Tac",
        statut: "Actif",
        expiration: "13/04/2025",
        detail: 1,
    },
    {
        id: 4,
        exploitant: "Tac Atral Allada",
        numero: "BJB01TAC20124200",
        regime: "Port Sec",
        statut: "Désactivé",
        expiration: "13/04/2025",
        detail: 1,
    },
    {
        id: 5,
        exploitant: "Knar Bénin",
        numero: "PVBJB03PEB02",
        regime: "Mae",
        statut: "Actif",
        expiration: "13/04/2025",
        detail: 1,
    },
    {
        id: 6,
        exploitant: "Bollore",
        numero: "PVBJB03PEB02",
        regime: "Mad Vrac",
        statut: "Désactivé",
        expiration: "13/04/2025",
        detail: 1,
    },
];

// Options pour filtrer par régime
const regimes = [
    { label: "Tous", value: "all" },
    { label: "Entrepôt Hydrocarbure", value: "Entrepôt Hydrocarbure" },
    { label: "Mad Vrac", value: "Mad Vrac" },
    { label: "Port Sec", value: "Port Sec" },
    { label: "Tac", value: "Tac" },
    { label: "Mad Roulant", value: "Mad Roulant" },
];



const handleAddAgrement = (agrement: {
    categorie: string;
    type: string;
    site: string;
    name: string;
}) => {
    // Ici vous ajouterez la logique pour sauvegarder le nouvel agrément
    console.log("Nouvel agrément:", agrement);
    alert(`Agrément ${agrement.name} ajouté avec succès!`);
};

const Agrement = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedRegime, setSelectedRegime] = useState("");
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const navigate = useNavigate();

    // Filtrage combiné recherche + régime + statut
    const filteredData = AgrementData.filter(
        (item) =>
            (item.exploitant.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.numero.toLowerCase().includes(searchTerm.toLowerCase())) &&
            (selectedRegime === "" || selectedRegime === "all" || item.regime === selectedRegime)
    );

    return (
        <div className="min-h-screen p-5">
            <div className="mb-8">
                {/* Header */}
                <div className="flex w-full justify-between items-center gap-5 py-4">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Gestion des agréments
                    </h1>

                    <Button onClick={() => setIsAddModalOpen(true)}>
                        Ajouter un agrément
                    </Button>
                </div>

                {/* Section Recherche */}
                <div className="mb-6">
                    <h2 className="text-lg font-semibold text-gray-700 mb-3">Recherche</h2>
                    <div className="flex gap-5 py-3">
                        <div className="">
                            <Input
                                type="search"
                                placeholder="Recherche"
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="h-10 text-black"
                                icon={<MagnifyingGlassIcon />}
                            />
                        </div>
                        <div className="">
                            <CustomSelect
                                value={selectedRegime}
                                onValueChange={setSelectedRegime}
                                options={regimes}
                                placeholder="Filtrer par régime"
                                className="h-10 w-10"
                            />
                        </div>

                    </div>
                </div>

                {/* Séparateur */}
                <div className="border-t border-gray-300 my-4"></div>

                {/* Tableau */}
                <div className="overflow-x-auto border border-gray-200 rounded-md">
                    <table className="min-w-full border-collapse">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Exploitant</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">	Régime suspensif</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Statut</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Expiration</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Détail</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.map((item) => (
                                <tr
                                    key={item.id}
                                    className="border-t border-gray-200 hover:bg-gray-50"
                                >
                                    <td className="text-black px-4 py-2">
                                        <div>{item.exploitant}</div>
                                        <div className="text-sm text-gray-300">{item.numero}</div>
                                    </td>
                                    <td className="text-black px-4 py-2">
                                        {item.regime}
                                        <div className="text-sm text-gray-300">{item.site}</div>
                                    </td>
                                    <td className="text-black px-4 py-3">
                                        {item.statut === "Actif" ? (
                                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                                                Actif
                                            </span>
                                        ) : (
                                            <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
                                                Désactivé
                                            </span>
                                        )}
                                    </td>
                                    <td className="text-black px-4 py-3">{item.expiration}</td>
                                    <td className="text-black px-4 py-3">
                                        {/* admin-agrement-detail  */}

                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => navigate("/admin-agrement-detail")}
                                        >
                                            <InfoCircledIcon className="w-5 h-5 text-blue-600" />
                                        </Button>

                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Modal d'ajout d'agrément */}
                <AddAgrementModal
                    open={isAddModalOpen}
                    onOpenChange={setIsAddModalOpen}
                    onAddAgrement={handleAddAgrement}
                />
            </div>
        </div>
    );
};

export default Agrement;
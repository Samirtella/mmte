import {
    InfoCircledIcon,
    MagnifyingGlassIcon,
} from "@radix-ui/react-icons";
import React, { useState } from "react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { CustomSelect } from "../components/ui/Select";
import { AddPartenaireModal } from "../components/modal/AddPartenaireModal";
import { useNavigate } from "react-router";

type TypePartenaire = {
    id: number;
    nom: string;
    numero: string;
    statut: "Actif" | "Inactif";
    expiration: string; // format JJ/MM/AAAA
    categorie: string;
};

const PartenaireData: TypePartenaire[] = [
    {
        id: 1,
        nom: "BC",
        numero: "98000001",
        statut: "Actif",
        expiration: "10/10/25",
        categorie: "Entrepôt hydrocarbure",
    },
    {
        id: 2,
        nom: "BY",
        numero: "98000002",
        statut: "Inactif",
        expiration: "10/10/25",
        categorie: "Mad roulant",
    },
    {
        id: 3,
        nom: "BA",
        numero: "98000003",
        statut: "Actif",
        expiration: "10/10/25",
        categorie: "Port sec",
    },
    {
        id: 4,
        nom: "BC",
        numero: "98000004",
        statut: "Inactif",
        expiration: "10/10/25",
        categorie: "Mad vrac",
    },
    {
        id: 5,
        nom: "DE",
        numero: "98000005",
        statut: "Actif",
        expiration: "10/10/25",
        categorie: "Entrepôt industriel",
    },
    {
        id: 6,
        nom: "RBC",
        numero: "98000006",
        statut: "Inactif",
        expiration: "10/10/25",
        categorie: "Entrepôt stokage",
    },
    {
        id: 7,
        nom: "RBC",
        numero: "98000007",
        statut: "Inactif",
        expiration: "10/10/25",
        categorie: "Mae",
    },
];


// Options pour filtrer par catégorie
const categories = [
    { label: "Toutes", value: "all" },
    { label: "Entrepôt hydrocarbure", value: "Entrepôt hydrocarbure" },
    { label: "Mad roulant", value: "Mad roulant" },
    { label: "Port sec", value: "Port sec" },
    { label: "Mad vrac", value: "Mad vrac" },
    { label: "Entrepôt industriel", value: "Entrepôt industriel" },
    { label: "Entrepôt stokage", value: "Entrepôt stokage" },
    { label: "Mae", value: "Mae" },
];

const handleAddPartenaire = (partenaire: {
    nom: string;
    numero: string;
    categorie: string;
    expiration: string;
}) => {
    // Ici vous ajouterez la logique pour sauvegarder le nouveau partenaire
    console.log("Nouveau partenaire:", partenaire);
    alert(`Partenaire ${partenaire.nom} ajouté avec succès!`);
};

const Partenaire = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const navigate = useNavigate();
    // Filtrage combiné recherche + categorie 
    const filteredData = PartenaireData.filter(
        (item) =>
            (item.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.numero.toLowerCase().includes(searchTerm.toLowerCase())) &&
            (selectedCategory === "" || selectedCategory === "all" || item.categorie === selectedCategory)
    );

    return (
        <div className="min-h-screen p-5">
            <div className="mb-8">
                {/* Header */}
                <div className="flex w-full justify-between items-center gap-5 py-4">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Gestion des partenaires
                    </h1>


                    <Button onClick={() => setIsAddModalOpen(true)}>
                        Ajouter un partenaire
                    </Button>
                </div>

                {/* Section Recherche */}
                <div className="mb-6">
                    <h2 className="text-lg font-semibold text-gray-700 mb-3">Recherche</h2>
                    <div className="flex gap-5 py-3">
                        <div >
                            <Input
                                type="search"
                                placeholder="Recherche"
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="h-10 text-black"
                                icon={<MagnifyingGlassIcon />}
                            />
                        </div>
                        <div >
                            <CustomSelect
                                value={selectedCategory}
                                onValueChange={setSelectedCategory}
                                options={categories}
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
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Nom</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Numéro</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Statut</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Expiration</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Catégorie</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Détail</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.map((item) => (
                                <tr
                                    key={item.id}
                                    className="border-t border-gray-200 hover:bg-gray-50"
                                >
                                    <td className="text-black px-4 py-3">{item.nom}</td>
                                    <td className="text-black px-4 py-3">{item.numero}</td>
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
                                    <td className="text-black px-4 py-3">{item.categorie}</td>
                                    <td className="text-black px-4 py-3">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => navigate("/admin-partner-detail")}
                                        >
                                            <InfoCircledIcon className="w-5 h-5 text-blue-600" />
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>


                {/* Modal d'ajout de partenaire */}
                <AddPartenaireModal
                    open={isAddModalOpen}
                    onOpenChange={setIsAddModalOpen}
                    onAddPartenaire={handleAddPartenaire}
                />
            </div>
        </div>
    );
};

export default Partenaire;
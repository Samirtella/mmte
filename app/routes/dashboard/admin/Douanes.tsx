import {
    DotsHorizontalIcon,
    InfoCircledIcon,
    MagnifyingGlassIcon,
    Pencil1Icon,
} from "@radix-ui/react-icons";
import React, { useState } from "react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { CustomSelect } from "../components/ui/Select";
import { AddDouanesModal } from "../components/modal/AddDouanesModal";
import { EditeDouanesModal } from "../components/modal/EditeDouanesModal";
import { useNavigate } from "react-router";
import { CustomDropdown } from "../components/ui/CustomDropdown";

type TypeDouanes = {
    id: number;
    nom: string;
    telephone: string;
    email: string;
    recette: string;
};

const DouanesData: TypeDouanes[] = [
    {
        id: 1,
        nom: "Douane Hydro",
        telephone: "0161XXXXXX",
        email: "douane@email.com",
        recette: "Entrepôt hydrocarbure",
    },
    {
        id: 2,
        nom: "Douane Béninoise",
        telephone: "0161XXXXXX",
        email: "douane@email.com",
        recette: "Entrepôt industriel",
    },
    {
        id: 3,
        nom: "Régime Economique",
        telephone: "0161XXXXXX",
        email: "douane@email.com",
        recette: "Entrepôt stokage",
    },
    {
        id: 4,
        nom: "Douane Tac",
        telephone: "0161XXXXXX",
        email: "douane@email.com",
        recette: "Tac",
    },
    {
        id: 5,
        nom: "Douane Depôt",
        telephone: "0161XXXXXX",
        email: "douane@email.com",
        recette: "Depôt",
    },
    {
        id: 6,
        nom: "Ecor",
        telephone: "0161XXXXXX",
        email: "douane@email.com",
        recette: "Mad vrac",
    },
];


// Options pour filtrer par catégorie
const recette = [
    { label: "Toutes", value: "all" },
    { label: "Entrepôt hydrocarbure", value: "Entrepôt hydrocarbure" },
    { label: "Mad roulant", value: "Mad roulant" },
    { label: "Port sec", value: "Port sec" },
    { label: "Mad vrac", value: "Mad vrac" },
    { label: "Entrepôt industriel", value: "Entrepôt industriel" },
    { label: "Entrepôt stokage", value: "Entrepôt stokage" },
    { label: "Mae", value: "Mae" },
];

const handleAddDouanes = (douanes: {
    nom: string;
    telephone: string;
    categorie: string;
    email: string;
}) => {
    // Ici vous ajouterez la logique pour sauvegarder le nouveau service
    console.log("Nouveau services:", douanes);
    alert(`Services ${douanes.nom} ajouté avec succès!`);
};

const handleEditeDouanes = (douanes: {
  nom: string;
  telephone: string;
  categorie: string;
  email: string;
}) => {
  // make logique
  console.log("New info services:", douanes);
  alert(`service ${douanes.nom} mis à jour avec succès!`);
}

const Douanes = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
      const [isEditeDouanesModalOpen, setIsEditeDouanesModalOpen] = useState(false);

    const navigate = useNavigate();
    // Filtrage combiné recherche + recette 
    const filteredData = DouanesData.filter(
        (item) =>
            (item.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.telephone.toLowerCase().includes(searchTerm.toLowerCase())) &&
            (selectedCategory === "" || selectedCategory === "all" || item.recette === selectedCategory)
    );
    

    return (
        <div className="min-h-screen p-5">
            <div className="mb-8">
                {/* Header */}
                <div className="flex w-full justify-between items-center gap-5 py-4">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Gestion des douanes
                    </h1>


                    <Button onClick={() => setIsAddModalOpen(true)}>
                        Ajouter un service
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
                                options={recette}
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
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Nom du service</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Téléphone</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Email</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Recette</th>
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.map((item) => (
                                <tr
                                    key={item.id}
                                    className="border-t border-gray-200 hover:bg-gray-50"
                                >
                                    <td className="text-black px-4 py-3">{item.nom}</td>
                                    <td className="text-black px-4 py-3">{item.telephone}</td>
                                    <td className="text-black px-4 py-3">{item.email}</td>
                                    <td className="text-black px-4 py-3">{item.recette}</td>
                                    <td className=" text-black px-4 py-3">
                                        <CustomDropdown
                                            trigger={<DotsHorizontalIcon />}
                                            items={[
                                                {
                                                    label: "Éditer",
                                                    icon: <Pencil1Icon />,
                                                    onClick: () => setIsEditeDouanesModalOpen(true),
                                                },
                                                {
                                                    label: "Utilisateur",
                                                    icon: <InfoCircledIcon />,
                                                    onClick: () => navigate("/admin-partner-detail"),
                                                },
                                            ]}
                                        />
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>


                {/* Modal d'ajout de douanes */}
                <AddDouanesModal
                    open={isAddModalOpen}
                    onOpenChange={setIsAddModalOpen}
                    onAddDouanes={handleAddDouanes}
                />
                {/* Modal Edite douanes */}
                        <EditeDouanesModal
                          open={isEditeDouanesModalOpen}
                          onOpenChange={setIsEditeDouanesModalOpen}
                          onEditeDouanes={handleEditeDouanes}
                        />
            </div>
        </div>
    );
};

export default Douanes;
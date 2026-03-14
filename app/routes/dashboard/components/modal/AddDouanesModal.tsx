import * as Dialog from "@radix-ui/react-dialog";
import { Cross2Icon } from "@radix-ui/react-icons";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { CustomSelect } from "../ui/Select";
import { useState } from "react";
import { InputDate } from "../ui/InputDate";

// Options pour le modal d'ajout
const modalCategories = [
    { label: "Entrepôt Hydrocarbure", value: "Entrepôt Hydrocarbure" },
    { label: "Mad roulant", value: "Mad roulant" },
    { label: "Port sec", value: "Port sec" },
    { label: "Mad vrac", value: "Mad vrac" },
    { label: "Entrepôt industriel", value: "Entrepôt industriel" },
];

interface AddDouanesModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onAddDouanes: (douanes: {
        nom: string;
        telephone: string;
        categorie: string;
        email: string;
    }) => void;
}

export const AddDouanesModal: React.FC<AddDouanesModalProps> = ({
    open,
    onOpenChange,
    onAddDouanes,
}) => {
    const [newDouanes, setNewDouanes] = useState({
        nom: "content",
        telephone: "content",
        categorie: "Entrepôt Hydrocarbure",
        email: "content", // Date par défaut comme dans l'image
    });

    const handleSubmit = () => {
        onAddDouanes(newDouanes);
        setNewDouanes({ nom: "", telephone: "", categorie: "", email: "" });
        onOpenChange(false);
    };

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="bg-black/50 fixed inset-0" />
                <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-md shadow-lg p-6 w-full max-w-md">
                    <div className="flex justify-between items-center mb-4">
                        <Dialog.Title className="text-black text-xl font-bold">
                            Ajouter un nouvel service
                        </Dialog.Title>
                        <Dialog.Close asChild>
                            <button className="cursor-pointer text-gray-500 hover:text-gray-700">
                                <Cross2Icon className="w-5 h-5" />
                            </button>
                        </Dialog.Close>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <h3 className="text-black mb-2">Catégories</h3>
                            <CustomSelect
                                value={newDouanes.categorie}
                                onValueChange={(value) => setNewDouanes({ ...newDouanes, categorie: value })}
                                options={modalCategories}
                                placeholder="Sélectionner une catégorie"
                            />
                        </div>

                        <div>
                            <h3 className="text-black mb-2">Nom du service</h3>
                            <Input
                                value={newDouanes.nom}
                                onChange={(e) => setNewDouanes({ ...newDouanes, nom: e.target.value })}
                                placeholder="Entrez le nom du partenaire"
                                className="text-black"
                            />
                        </div>

                        <div>
                            <h3 className="text-black mb-2">Téléphone</h3>
                            <Input
                                value={newDouanes.telephone}
                                onChange={(e) => setNewDouanes({ ...newDouanes, telephone: e.target.value })}
                                placeholder="Entrez le numéro du partenaire"
                                className="text-black"
                            />
                        </div>

                        <div>
                            <h3 className="text-black mb-2">Email</h3>
                           <Input
                                value={newDouanes.email}
                                onChange={(e) => setNewDouanes({ ...newDouanes, email: e.target.value })}
                                placeholder="Entrez le numéro du partenaire"
                                className="text-black"
                            />
                        </div>
                    </div>

                    <div className="flex justify-between space-x-3 mt-6">
                        <Dialog.Close asChild>
                            <Button variant="outline" className="w-1/2">
                                Annuler
                            </Button>
                        </Dialog.Close>
                        <Button
                            onClick={handleSubmit}
                            disabled={!newDouanes.nom || !newDouanes.telephone  || !newDouanes.categorie || !newDouanes.email}
                            className="w-1/2"
                        >
                            Enregistrer
                        </Button>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};
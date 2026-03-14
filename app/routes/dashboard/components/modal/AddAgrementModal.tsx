import * as Dialog from "@radix-ui/react-dialog";
import { Cross2Icon } from "@radix-ui/react-icons";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { CustomSelect } from "../ui/Select";
import { useState } from "react";
import { InputDate } from "../ui/InputDate";

// Options pour le modal d'ajout d'agrément
const modalCategories = [
    { label: "Entrepôt Hydrocarbure", value: "Entrepôt Hydrocarbure" },
    { label: "Mad roulant", value: "Mad roulant" },
    { label: "Port sec", value: "Port sec" },
    { label: "Mad vrac", value: "Mad vrac" },
    { label: "Entrepôt industriel", value: "Entrepôt industriel" },
];

// Options pour les types d'agrément
const typesAgrement = [
    { label: "Type 1", value: "type1" },
    { label: "Type 2", value: "type2" },
    { label: "Type 3", value: "type3" },
];

// Options pour les sites
const sites = [
    { label: "Site A", value: "siteA" },
    { label: "Site B", value: "siteB" },
    { label: "Site C", value: "siteC" },
];

interface AddAgrementModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onAddAgrement: (agrement: {
        name: string;
        categorie: string;
        type: string;
        site: string;
    }) => void;
}

export const AddAgrementModal: React.FC<AddAgrementModalProps> = ({
    open,
    onOpenChange,
    onAddAgrement,
}) => {
    const [newAgrement, setNewAgrement] = useState({
        name: "",
        categorie: "",
        type: "",
        site: "",
    });

    const handleSubmit = () => {
        onAddAgrement(newAgrement);
        setNewAgrement({
            name: "",
            categorie: "Mad roulant",
            type: "",
            site: ""
        });
        onOpenChange(false);
    };

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="bg-black/50 fixed inset-0" />
                <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-md shadow-lg p-6 w-full max-w-md max-h-[80vh] overflow-y-auto">
                    <div className="flex justify-between items-center mb-4">
                        <Dialog.Title className="text-black text-xl font-bold">
                            Ajouter un nouvel agrément
                        </Dialog.Title>
                        <Dialog.Close asChild>
                            <button className="cursor-pointer text-gray-500 hover:text-gray-700">
                                <Cross2Icon className="w-5 h-5" />
                            </button>
                        </Dialog.Close>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <h3 className="text-black font-semibold mb-2">Catégories</h3>
                            <CustomSelect
                                value={newAgrement.categorie}
                                onValueChange={(value) => setNewAgrement({ ...newAgrement, categorie: value })}
                                options={modalCategories}
                                placeholder="Choisissez une catégorie"
                            />
                        </div>

                        <div>
                            <h3 className="text-black font-semibold mb-2">Type</h3>
                            <CustomSelect
                                value={newAgrement.type}
                                onValueChange={(value) => setNewAgrement({ ...newAgrement, type: value })}
                                options={typesAgrement}
                                placeholder="Choisissez un type"
                            />
                        </div>

                        <div>
                            <h3 className="text-black font-semibold mb-2">Site</h3>
                            <CustomSelect
                                value={newAgrement.site}
                                onValueChange={(value) => setNewAgrement({ ...newAgrement, site: value })}
                                options={sites}
                                placeholder="Choisissez un site"
                            />
                        </div>

                        <div>
                            <h3 className="text-black font-semibold mb-2">Nom de l'agrément</h3>
                            <Input
                                value={newAgrement.name}
                                onChange={(e) => setNewAgrement({ ...newAgrement, name: e.target.value })}
                                placeholder="Entrez le nom de l'agrément"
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
                            disabled={!newAgrement.categorie || !newAgrement.type || !newAgrement.site || !newAgrement.name}
                            className="w-1/2"
                        >
                            Ajouter
                        </Button>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};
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



interface EditePartnerModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onEditePartner: (partner: {
        nom: string;
        numero: string;
        categorie: string;
        expiration: string;
    }) => void;
}

export const EditePartnerModal: React.FC<EditePartnerModalProps> = ({
    open,
    onOpenChange,
    onEditePartner,
}) => {
    const [newPartner, setNewPartner] = useState({
        nom: "BC",
        numero: "98000002",
        categorie: "Entrepôt Hydrocarbure",
        expiration: "11/10/25", // Date par défaut comme dans l'image
    });

    const handleSubmit = () => {
        onEditePartner(newPartner);
        setNewPartner({ nom: "", numero: "", categorie: "", expiration: "" });
        onOpenChange(false);
    };

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="bg-black/50 fixed inset-0" />
                <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-md shadow-lg p-6 w-full max-w-md max-h-[80vh] overflow-y-auto">
                    <div className="flex justify-between items-center mb-4">
                        <Dialog.Title className="text-black text-xl font-bold">
                            Modifier un partenaire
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
                                value={newPartner.categorie}
                                onValueChange={(value) => setNewPartner({ ...newPartner, categorie: value })}
                                options={modalCategories}
                                placeholder="Sélectionner une catégorie"
                            />
                        </div>

                        <div>
                            <h3 className="text-black mb-2">Nom du partenaire</h3>
                            <Input
                                value={newPartner.nom}
                                onChange={(e) => setNewPartner({ ...newPartner, nom: e.target.value })}
                                placeholder="Entrez le nom du partenaire"
                                className="text-black"
                            />
                        </div>

                        <div>
                            <h3 className="text-black mb-2">Numéro du partenaire</h3>
                            <Input
                                value={newPartner.numero}
                                onChange={(e) => setNewPartner({ ...newPartner, numero: e.target.value })}
                                placeholder="Entrez le numéro du partenaire"
                                className="text-black"
                            />
                        </div>

                        <div>
                            <h3 className="text-black mb-2">Date de fin de contrat</h3>
                            <InputDate
                                value={newPartner.expiration}
                                onChange={(value) => setNewPartner({ ...newPartner, expiration: value })}
                                placeholder="jj/mm/aaaa"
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
                            disabled={!newPartner.nom || !newPartner.numero || !newPartner.categorie}
                            className="w-1/2"
                        >
                            Modifier
                        </Button>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};
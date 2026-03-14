import * as Dialog from "@radix-ui/react-dialog";
import { Cross2Icon } from "@radix-ui/react-icons";
import { Button } from "../ui/Button";
import { useState } from "react";
import { Textarea } from "../ui/Textarea";


interface DisableUserModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onDisableUserPassword: (user: {
        content: string;
    }) => void;
}

export const DisableUserModal: React.FC<DisableUserModalProps> = ({
    open,
    onOpenChange,
    onDisableUserPassword,
}) => {
    const [newUser, setNewUser] = useState({
        content: "",
    });

    const handleSubmit = () => {
        onDisableUserPassword(newUser);
        setNewUser({
            content: "",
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
                            Désactiver utilisateur
                        </Dialog.Title>
                        <Dialog.Close asChild>
                            <button className="cursor-pointer text-gray-500 hover:text-gray-700">
                                <Cross2Icon className="w-5 h-5" />
                            </button>
                        </Dialog.Close>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <Textarea
                                value={newUser.content}
                                onChange={(e) => setNewUser({ ...newUser, content: e.target.value })}
                                placeholder="content..."
                                rows={5}
                                className="text-black placeholder:text-grey-400"
                            />

                            <p className="text-black relative pl-4">
                                <span className="text-red-600 absolute left-0">*</span>
                                Ce champ est obligatoire
                            </p>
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
                            disabled={!newUser.content}
                            className="w-1/2"
                        >
                            Valider
                        </Button>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};
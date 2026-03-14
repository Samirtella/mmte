import * as Dialog from "@radix-ui/react-dialog";
import { Cross2Icon } from "@radix-ui/react-icons";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { useState } from "react";
import { InputPassword } from "../ui/InputPassword";


interface EditeUserPasswordModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onEditeUserPassword: (user: {
        password: string;
        confirm_password: string;
    }) => void;
}

export const EditeUserPasswordModal: React.FC<EditeUserPasswordModalProps> = ({
    open,
    onOpenChange,
    onEditeUserPassword,
}) => {
    const [newUser, setNewUser] = useState({
        password: "",
        confirm_password: "",
    });

    const handleSubmit = () => {
        onEditeUserPassword(newUser);
        setNewUser({
            password: "",
            confirm_password: "",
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
                            Editer un utilisateur
                        </Dialog.Title>
                        <Dialog.Close asChild>
                            <button className="cursor-pointer text-gray-500 hover:text-gray-700">
                                <Cross2Icon className="w-5 h-5" />
                            </button>
                        </Dialog.Close>
                    </div>

                    <div className="space-y-4">
                        {/* <div>
                            <h3 className="text-black font-semibold mb-2">Mot de passe</h3>
                            <Input
                                value={newUser.password}
                                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                                placeholder="Entrez le nom "
                                className="text-black"
                            />
                        </div>
                        <div>
                            <h3 className="text-black font-semibold mb-2">Conifirmer mot de passe</h3>
                            <Input
                                value={newUser.confirm_password}
                                onChange={(e) => setNewUser({ ...newUser, confirm_password: e.target.value })}
                                placeholder="Entrez le prenom"
                                className="text-black"
                            />
                        </div> */}

                        <InputPassword
                            label="Mot de passe"
                            placeholder="Entrez votre mot de passe"
                            value={newUser.password}
                            onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                        />

                        <InputPassword
                            label="Confirmer le mot de passe"
                            placeholder="Confirmez votre mot de passe"
                            value={newUser.confirm_password}
                            onChange={(e) => setNewUser({ ...newUser, confirm_password: e.target.value })}
                        />



                    </div>

                    <div className="flex justify-between space-x-3 mt-6">
                        <Dialog.Close asChild>
                            <Button variant="outline" className="w-1/2">
                                Annuler
                            </Button>
                        </Dialog.Close>
                        <Button
                            onClick={handleSubmit}
                            disabled={!newUser.password || !newUser.confirm_password}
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
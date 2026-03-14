import * as Dialog from "@radix-ui/react-dialog";
import { Cross2Icon } from "@radix-ui/react-icons";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { useState } from "react";
 




interface EditeUserModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onEditeUser: (user: {
        last_name: string;
        first_name: string;
        tel: string;
        email: string;
    }) => void;
}

export const EditeUserModal: React.FC<EditeUserModalProps> = ({
    open,
    onOpenChange,
    onEditeUser,
}) => {
    const [newUser, setNewUser] = useState({
        last_name: "",
        first_name: "",
        tel: "",
        email: "",
    });

    const handleSubmit = () => {
        onEditeUser(newUser);
        setNewUser({
            last_name: "",
            first_name: "Mad roulant",
            tel: "",
            email: ""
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
                        <div>
                            <h3 className="text-black font-semibold mb-2">Nom de l'utilisateur</h3>
                            <Input
                                value={newUser.last_name}
                                onChange={(e) => setNewUser({ ...newUser, last_name: e.target.value })}
                                placeholder="Entrez le nom "
                                className="text-black"
                            />
                        </div>
                        <div>
                            <h3 className="text-black font-semibold mb-2">Prenom </h3>
                            <Input
                                value={newUser.first_name}
                                onChange={(e) => setNewUser({ ...newUser, first_name: e.target.value })}
                                placeholder="Entrez le prenom"
                                className="text-black"
                            />
                        </div>
                        <div>
                            <h3 className="text-black font-semibold mb-2">Téléphone  </h3>
                            <Input
                                value={newUser.tel}
                                onChange={(e) => setNewUser({ ...newUser, tel: e.target.value })}
                                placeholder="Entrez le téléphone"
                                className="text-black"
                            />
                        </div>
                        <div>
                            <h3 className="text-black font-semibold mb-2">Email  </h3>
                            <Input
                                value={newUser.email}
                                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                                placeholder="Entrez le mail"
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
                            disabled={!newUser.last_name }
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
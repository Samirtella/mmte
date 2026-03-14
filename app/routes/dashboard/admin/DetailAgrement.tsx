import { MagnifyingGlassIcon, DotsHorizontalIcon, Pencil2Icon, TrashIcon, Pencil1Icon, FileTextIcon, FileIcon } from "@radix-ui/react-icons";
import React, { useState } from "react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { InputDate } from "../components/ui/InputDate";
import { CustomSelect } from "../components/ui/Select";
import { CustomDropdown } from "../components/ui/CustomDropdown";
import { EditeAgrementModal } from "../components/modal/EditeAgrementModal";
import { AddUserModal } from "../components/modal/AddUserModal";
import { EditeUserModal } from "../components/modal/EditeUserModal";
import { EditeUserPasswordModal } from "../components/modal/EditeUserPasswordModal";
import { DisableUserModal } from "../components/modal/DisableUserModal";

type Utilisateur = {
  id: number;
  nom: string;
  telephone: string;
  email: string;
  statut: "Actif" | "Inactif";
};

const utilisateursData: Utilisateur[] = [
  {
    id: 1,
    nom: "Sylvestre SEWA",
    telephone: "0161XXXXXX",
    email: "sylvestre@email.com",
    statut: "Inactif",
  },
  {
    id: 2,
    nom: "Cyrille MEDEGOUN",
    telephone: "0161XXXXXX",
    email: "cyrille@email.com",
    statut: "Actif",
  },
  {
    id: 3,
    nom: "Blandine KOUASSI",
    telephone: "0161XXXXXX",
    email: "blandine@email.com",
    statut: "Actif",
  },
  {
    id: 4,
    nom: "Morel Augoubi HAM",
    telephone: "0161XXXXXX",
    email: "morel@email.com",
    statut: "Actif",
  },
];

const handleEditeAgrement = (agrement: {
  categorie: string;
  type: string;
  site: string;
  name: string;
}) => {
  // make logique
  console.log("Nouvel agrément:", agrement);
  alert(`Agrément ${agrement.name} ajouté avec succès!`);
};


const handleAddUser = (user: {
  last_name: string;
  first_name: string;
  tel: string;
  email: string;
}) => {
  // make logique
  console.log("Nouvel utilisateur:", user);
  alert(`utilisateur ${user.last_name} ajouté avec succès!`);
}

const handleEditeUser = (user: {
  last_name: string;
  first_name: string;
  tel: string;
  email: string;
}) => {
  // make logique
  console.log("New info utilisateur:", user);
  alert(`utilisateur ${user.last_name} mis à jour avec succès!`);
}

const handleEditeUserPassword = (user: {
  password: string;
  confirm_password: string;
}) => {
  // make logique
  console.log("Password utilisateur:", user);
  alert(`utilisateur password ${user.password} mis à jour avec succès!`);
}

const handleDisableUserPassword = (user: {
  content: string;
}) => {
  // make logique
  console.log("Password utilisateur:", user);
  alert(`Disable reason : ${user.content}`);
}

const DetailAgrement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [statutFilter, setStatutFilter] = useState("");
  const [isEditeModalOpen, setIsEditeModalOpen] = useState(false);
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [isEditeUserModalOpen, setIsEditeUserModalOpen] = useState(false);
  const [isEditeUserPasswordModalOpen, setIsEditeUserPasswordModalOpen] = useState(false);
  const [isDisableUserModalOpen, setIsDisableUserModalOpen] = useState(false);


  const filteredUtilisateurs = utilisateursData.filter((user) => {
    const matchSearch =
      user.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchStatut =
      !statutFilter || statutFilter === "all" || user.statut === statutFilter;

    return matchSearch && matchStatut;
  });

  return (
    <div className="min-h-screen p-5">
      <div className="mb-8">
        {/* Header */}
        <div className="flex w-full justify-between items-center gap-5 py-4">
          <h1 className="text-2xl font-bold text-gray-800">
            Détail de l’agrément
          </h1>

          <Button
            onClick={() => setIsEditeModalOpen(true)} >
            Modifier l’agrément
          </Button>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Colonne de gauche - Exploitant */}
          <div className="flex-1 space-y-4 bg-gray-100 p-4 rounded">
            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700 mb-1">Exploitant :</h3>
              <p className="text-gray-600">Puma Energie Bénin SA</p>
            </div>

            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700 mb-1">N° d’agrément :</h3>
              <p className="text-gray-600">PVBJBG9FEB02</p>
            </div>

            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700 mb-1">Catégorie :</h3>
              <p className="text-gray-600">PVBJBG9FEB02</p>
            </div>

            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700 mb-1">
                Raison sociale du commissaire agréé en douane :
              </h3>
              <p className="text-gray-600">-</p>
            </div>

            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700 mb-1">
                Raison sociale du propriétaire :
              </h3>
              <p className="text-gray-600">-</p>
            </div>
          </div>

          {/* Colonne de droite - Raison sociale */}
          <div className="flex-1 space-y-4 bg-gray-100 p-4 rounded">
            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700 mb-1">Raison sociale :</h3>
              <p className="text-gray-600">-</p>
            </div>

            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700 mb-1">
                Nom du commissaire :
              </h3>
              <p className="text-gray-600">-</p>
            </div>

            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700 mb-1">
                Désignation commerciale :
              </h3>
              <p className="text-gray-600">-</p>
            </div>

            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700 mb-1">
                Date de délivrance :
              </h3>
              <p className="text-gray-600">-</p>
            </div>

            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700 mb-1">
                Référence Sydonia :
              </h3>
              <p className="text-gray-600">-</p>
            </div>

            <div className="flex justify-between items-center">
              <h3 className="font-medium text-gray-700 mb-1">
                Référence de soumission :
              </h3>
              <p className="text-gray-600">-</p>
            </div>
          </div>
        </div>

        {/* Séparator */}
        <div className="border-t border-gray-300 my-6"></div>

        {/* Section Liste users */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Liste des utilisateurs
            </h2>
            <Button
              variant="default"
              onClick={() => setIsAddUserModalOpen(true)}
            >
              Ajouter un utilisateur
            </Button>
          </div>

          {/* Section Recherche + Filtres */}
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center mb-4">
            <div className="flex-1 md:max-w-xs">
              <Input
                type="search"
                placeholder="Recherche"
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-10"
                icon={<MagnifyingGlassIcon />}
              />
            </div>

            <div className="w-40">
              <InputDate
                value={dateFilter}
                onChange={setDateFilter}
                placeholder="Any date"
              />
            </div>

            <div className="w-40">
              <CustomSelect
                value={statutFilter}
                onValueChange={setStatutFilter}
                options={[
                  { label: "Tous", value: "all" },
                  { label: "Actif", value: "Actif" },
                  { label: "Inactif", value: "Inactif" },
                ]}
                placeholder="Statut"
              />
            </div>
          </div>

          {/* Tableau des utilisateurs */}
          <div className="overflow-x-auto border border-gray-200 rounded-md">
            <table className="min-w-full border-collapse">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">
                    Nom & Prénoms
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">
                    Téléphone
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">
                    Email
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">
                    Statut
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-gray-700">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredUtilisateurs.map((user) => (
                  <tr
                    key={user.id}
                    className="border-t border-gray-200 hover:bg-gray-50"
                  >
                    <td className="text-black px-4 py-3">{user.nom}</td>
                    <td className="text-black px-4 py-3">{user.telephone}</td>
                    <td className="text-black px-4 py-3">{user.email}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm
                          ${user.statut === "Actif" ? "bg-green-100 text-green-700" : ""}
                          ${user.statut === "Inactif" ? "bg-red-100 text-red-700" : ""}
                        `}
                      >
                        {user.statut}
                      </span>
                    </td>

                    <td className="px-4 py-3 text-black">

                      <CustomDropdown
                        trigger={
                          <DotsHorizontalIcon />
                        }
                        items={[
                          {
                            label: "Editer",
                            icon: <Pencil1Icon />,
                            onClick: () => setIsEditeUserModalOpen(true),
                          },
                          {
                            label: "Réinitialiser mot de passe",
                            icon: <FileIcon />,
                            onClick: () => setIsEditeUserPasswordModalOpen(true),
                          },
                          {
                            label: "Désactiver",
                            icon: <TrashIcon />,
                            className: "text-red-600 hover:bg-red-100 border-gray-200 border-t",
                            onClick: () => setIsDisableUserModalOpen(true),
                          },
                        ]}
                      />

                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>


        {/* Modal d'edite agrement */}
        <EditeAgrementModal
          open={isEditeModalOpen}
          onOpenChange={setIsEditeModalOpen}
          onEditeAgrement={handleEditeAgrement}
        />
        {/* Modal add user */}
        <AddUserModal
          open={isAddUserModalOpen}
          onOpenChange={setIsAddUserModalOpen}
          onAddUser={handleAddUser}
        />
        {/* Modal Edite user */}
        <EditeUserModal
          open={isEditeUserModalOpen}
          onOpenChange={setIsEditeUserModalOpen}
          onEditeUser={handleEditeUser}
        />

        {/* Modal Edite User Password Modal */}
        <EditeUserPasswordModal
          open={isEditeUserPasswordModalOpen}
          onOpenChange={setIsEditeUserPasswordModalOpen}
          onEditeUserPassword={handleEditeUserPassword}
        />

        {/* Modal Disable User Modal */}
        <DisableUserModal
          open={isDisableUserModalOpen}
          onOpenChange={setIsDisableUserModalOpen}
          onDisableUserPassword={handleDisableUserPassword}
        />
      </div>
    </div>
  );
};

export default DetailAgrement;

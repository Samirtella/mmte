
import { ChevronRightIcon, GridIcon } from '@radix-ui/react-icons';
import React from 'react'


type StatCardProps = {
    title: string;
    value: number;
};

const StatCard: React.FC<StatCardProps> = ({ title, value }) => {
    return (
        <div className="bg-gray-100 p-4 rounded-2xl shadow-sm  hover:shadow-md transition-all duration-300 ">

            <div className="text-black flex items-center py-4  text-lg  ">
                <GridIcon className="me-2 w-4 h-4" />
                <span>{title}</span>
            </div>

            <div className="text-black  flex justify-between items-center pt-4 hover:text-gray-700 transition">
                <div className="text-2xl font-semibold  ">{value}</div>
                <button className={` rounded-md  focus:outline-none  border   `}>
                    <ChevronRightIcon />
                </button>
            </div>
        </div>
    );
};

const Dashboard = () => {

    const stats = [
        { title: "Demande en attente de traitement", value: 1 },
        { title: "Demande en attente de soumission", value: 1 },
        { title: "Marchandises en stock", value: 530 },
        { title: "Marchandises en dépôt", value: 0 },
        { title: "Rapports en attente de traitement", value: 1 },
    ];


    return <>
        <div className="p-6 space-y-6">
            <h1 className="font-bold md:text-4xl sm:text-3xl text-black ">
                Bienvenue sur <span className="text-blue-700">MMTE</span> | Parc Trader
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {stats.map((stat, index) => (
                    <StatCard key={index} title={stat.title} value={stat.value} />
                ))}
            </div>
        </div>
    </>
}

export default Dashboard
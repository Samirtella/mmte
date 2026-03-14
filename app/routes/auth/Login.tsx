import React, { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router';

const Login = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const redirect = useNavigate();

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (email === 'admin@gmail.com' && password === "1234") {
            redirect('/admin-dashboard', { replace: true })
            alert(" identifiant correcte")

        } else {
            alert("Mauvais identifiant")
        }
    }

    return (
        <div className='w-screen h-screen bg-[url(/images/bg-login.jpg)] bg-cover bg-center  bg-no-repeat' >
            {/* Overlay */}
            <div className="absolute inset-0 bg-[rgba(80,80,80,0.2)] z-10" />

            {/* Contenu centré */}

            <div className="relative z-20 flex flex-col items-center justify-center w-full h-full">

                <div className=" w-[85.384px] h-[93.324px] bg-[url('/images/Logo_douanes_beninoises.png')] bg-cover bg-no-repeat bg-[50%]">
                </div>
                <form onSubmit={handleSubmit} className=" m-8  bg-white bg-opacity-90 p-8 rounded-lg shadow-lg w-full max-w-md flex flex-col  justify-center "  >
                    <h2 className="text-2xl font-bold mb-6 text-center text-black">Connectez-vous !</h2>
                    <div className="mb-4">
                        {/* <label className="block text-sm font-medium mb-1">Email</label> */}
                        <input
                            type="email"
                            className="w-full p-2 border border-gray-300 rounded text-black placeholder:text-gray-400"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="mb-6">
                        {/* <label className="block text-sm font-medium mb-1">Mot de passe</label> */}
                        <input
                            type="password"
                            className="w-full p-2 border border-gray-300 rounded text-black placeholder:text-gray-400"
                            placeholder="Mot de passe"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button
                        type="submit"
                        className=" bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition cursor-pointer"
                    >
                        Se connecter
                    </button>

                    <a href="" className='text-center underline mt-2 text-black'>Mot de passe oublié ?</a>
                </form>
            </div>
        </div>
    )
}

export default Login
import Image from 'next/image';
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import { LightningBoltIcon } from '@heroicons/react/solid';
import { signOut, useSession } from "next-auth/react"
import { FaPowerOff } from "@react-icons/all-files/fa/FaPowerOff";

//NIVEL GENERAL
const level = "6";

export const Footer = () => {
    const { data: session, status } = useSession();
    const Router = useRouter();
    const [description, setDescription] = useState<any>();
  

    const handleSignOut = async (e: any) => {
        try {
            console.log(e.accessToken);
            const logOut = await axios.post(process.env.apiURL + "/logout",{
                
            }, {
                headers: {
                    accept: '*/*',
                    'Authorization': "Bearer " + e.accessToken
                }
            });
            const resp = await logOut.data;
            console.log(resp);
            if (resp) {
                const res: any = await signOut({
                    callbackUrl: `/login`,
                    redirect:false
                });
            }
        } catch (err) {
            console.log(err);
        }
    }

    if (Router.route == "/main") {
        return (
            <div className="flex flex-col px-6 py-5 text-white shadow-2xl bg-colorbottom1 md:justify-between md:flex-row space-y-2">
                {/*
                    <div className="flex flex-col w-auto bg-red-300 justify-items-center md:justify-start md:flex-row space-x-14 space-y-2">
                  */}
                <div className="flex flex-col justify-center md:justify-start md:items-center md:flex-row space-y-2 space-x-1">
                  <div className="relative h-8 mx-auto w-36 lg:w-56 lg:h-14">
                        <Image src="/img/logo2.png" alt="Logo" layout="fill" objectFit="cover" />
                    </div>
                </div>
                <div className="flex items-center justify-center sm:justify-end">
                    <button className="p-3 group rounded-3xl hover:bg-onColor" onClick={() => handleSignOut(session)}>
                        <div className="flex items-center space-x-1">
                          <div className="w-6 h-6 p-1 bg-white group-hover:bg-colorbottom1 rounded-xl">
                            <FaPowerOff className="m-auto text-mainfontcolor group-hover:text-white"/>
                          </div>
                          <p className="text-sm font-semibold group-hover:text-mainfontcolor">Cerrar Sesion</p>
                        </div>
                    </button>
                </div>
            </div>
        )
    }
    return (
        <div className="flex flex-col justify-center px-6 py-5 text-white shadow-2xl bg-colorbottom1 md:justify-between md:flex-row space-y-2">
            <div className="flex flex-col justify-center md:justify-start md:items-center md:flex-row space-y-2 space-x-1 md:space-x-10">
                <div className="flex flex-col justify-center w-56 space-y-4">
                    <div className="relative w-56 mx-auto h-14">
                        <Image src="/img/logo2.png" alt="Logo" layout="fill" objectFit="cover" />
                    </div>
                    <p className="w-56 text-xs text-justify">
                        {description}
                    </p>
                </div>
            </div>
            <div className="flex items-center justify-center sm:justify-end">
                    <button className="p-3 group rounded-3xl hover:bg-onColor" onClick={() => handleSignOut(session)}>
                        <div className="flex items-center space-x-1">
                          <div className="w-6 h-6 p-1 bg-white group-hover:bg-colorbottom1 rounded-xl">
                            <FaPowerOff className="m-auto text-mainfontcolor group-hover:text-white"/>
                          </div>
                          <p className="text-sm font-semibold group-hover:text-mainfontcolor">Cerrar Sesion</p>
                        </div>
                    </button>
                </div>
        </div >
    )

}

export default Footer;

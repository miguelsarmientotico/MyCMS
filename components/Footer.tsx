import Image from 'next/image';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { PhoneIcon, LocationMarkerIcon, } from '@heroicons/react/solid';
import { signOut, useSession } from "next-auth/client"
import { FaPowerOff } from "@react-icons/all-files/fa/FaPowerOff";

export const Footer = () => {
    const [session, loading] = useSession();
    const Router = useRouter();

    useEffect(() => {

    }, [session, loading]);

    const handleSignOut = async (e: any) => {
        try {
            console.log(e.accessToken);
            const logOut = await axios.post(process.env.apiURL + "/logout", {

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
                    redirect: false
                });
            }
        } catch (err) {
            console.log(err);
        }
    }

    if (Router.route == "/main") {
        return (
            <div className="flex flex-col justify-center px-3 py-5 text-white shadow-2xl bg-ant-blue-400 md:justify-between md:flex-row space-y-2">
            <div className="flex flex-col justify-center md:justify-start md:items-center md:flex-row space-y-2">
                <div className="flex flex-col justify-center w-56 space-y-4">
                    <div className="relative w-56 mx-auto h-16">
                        <Image src="/img/logo_antapacay_blanco.png" alt="Logo" layout="fill" objectFit="contain" />
                    </div>
                </div>
                <div className='flex justify-center'>
                        <button className="p-3 rounded-lg hover:bg-ant-orange-50 duration-300 w-5/6">
                            <a href="https://antapacay.manualinteractivo.com/troubleshouting/Troubleshooting-Antapaccay.apk">
                                <p className="text-sm font-semibold">Descargar Aplicativo Troubleshooting</p>
                            </a>
                        </button>
                    </div>
                    <div className='flex justify-center'>
                        <button className="p-3 rounded-lg hover:bg-ant-orange-50 duration-300 w-5/6">
                            <a href="https://antapacay.manualinteractivo.com/troubleshouting/rutinas_operacion_beta2.apk">
                                <p className="text-sm font-semibold">Descargar Aplicativo RUT-OP</p>
                            </a>
                        </button>
                    </div>
                <div className="flex flex-col justify-center px-2 ">
                    <p className="flex flex-row items-center justify-center text-base font-semibold text-white md:justify-start md:mx-3">Información</p>
                    <div className="flex flex-row items-center justify-center md:justify-start mt-1">
                        <LocationMarkerIcon className="w-5 h-5 mx-3 " />
                        <p className="text-sm text-justify">Ed. República, Pasaje Los Delfines 159, Urb. Las Gardenias, Surco, Lima, Lima </p>
                    </div>
                    <div className="flex flex-row items-center justify-center md:justify-start mt-1">
                        <PhoneIcon className="w-5 h-5 mx-3 " />
                        <p className="text-sm text-justify">Teléfono</p>
                    </div>
                </div>
            </div>
             <div className="flex items-center justify-center">
                    <button className="py-6 px-4 group rounded-lg hover:bg-ant-blue-50" onClick={() => handleSignOut(session)}>
                        <div className="flex items-center space-x-1">
                            <div className="w-6 h-6 p-1 bg-white group-hover:bg-ant-blue-50 rounded-xl">
                                <FaPowerOff className="m-auto text-ant-blue-200 group-hover:text-white" />
                            </div>
                            <p className="text-base font-semibold group-hover:text-white">Cerrar Sesión</p>
                        </div>
                    </button>
                </div>
           </div>
        )
    }
    return (
        <div className="flex flex-col justify-center px-6 py-5 text-white shadow-2xl bg-ant-blue-400 md:justify-between md:flex-row space-y-2">
            <div className="flex flex-col justify-center md:justify-start md:items-center md:flex-row space-y-2 space-x-1 md:space-x-10">
                <div className="flex flex-col justify-center w-56 space-y-4">
                    <div className="relative w-56 mx-auto h-14">
                        <Image src="/img/logo_antapacay_blanco.png" alt="Logo" layout="fill" objectFit="contain" />
                    </div>
                </div>
                <div className="flex flex-col justify-center px-2 ">
                    <p className="flex flex-row items-center justify-center text-base font-semibold text-white md:justify-start md:mx-3">Información</p>
                    <div className="flex flex-row items-center justify-center md:justify-start mt-1">
                        <LocationMarkerIcon className="w-5 h-5 mx-3 " />
                        <p className="text-sm text-justify">Ed. República, Pasaje Los Delfines 159, Urb. Las Gardenias, Surco, Lima, Lima </p>
                    </div>
                    <div className="flex flex-row items-center justify-center md:justify-start mt-1">
                        <PhoneIcon className="w-5 h-5 mx-3 " />
                        <p className="text-sm text-justify">Teléfono</p>
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-center">
                    <button className="py-6 px-4 group rounded-lg hover:bg-ant-blue-50" onClick={() => handleSignOut(session)}>
                        <div className="flex items-center space-x-1">
                            <div className="w-6 h-6 p-1 bg-white group-hover:bg-ant-blue-50 rounded-xl">
                                <FaPowerOff className="m-auto text-ant-blue-200 group-hover:text-white" />
                            </div>
                            <p className="text-base font-semibold group-hover:text-white">Cerrar Sesión</p>
                        </div>
                    </button>
                </div>
        </div >
    )

}

export default Footer;

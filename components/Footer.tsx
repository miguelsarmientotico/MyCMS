import Image from 'next/image';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { PhoneIcon, LocationMarkerIcon, LightningBoltIcon } from '@heroicons/react/solid';
import { signOut, useSession } from "next-auth/client"
import { FaPowerOff } from "@react-icons/all-files/fa/FaPowerOff";

//NIVEL GENERAL
const level = "9";

export const Footer = () => {
    const [session, loading] = useSession();
    const Router = useRouter();
    const [levels, setLevels] = useState<any>();
    const [description, setDescription] = useState<any>();

    const reqData = async (token: any) => {
        const res = await axios.get(process.env.apiURL + "/levelEspecific/" + level, {
            headers: {
                'Authorization': "Bearer " + token
            }
        });
        const levelD = await res.data;
        try {
            setLevels(levelD.data[0].levels)
            setDescription(levelD.data[0].description)
        } catch (err) {
            console.log(err);
        }
    }
    useEffect(() => {
        if (session) {
            reqData(session.accessToken);
        }
    }, [level, session, loading]);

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
                    callbackUrl: `${window.location.origin}/login`,
                    redirect:false
                });
            }
        } catch (err) {
            console.log(err);
        }
    }

    if (Router.route == "/main") {
        return (
            <div className="flex flex-col px-6 py-5 text-white shadow-2xl md:justify-center bg-ant-blue-400 md:justify-between md:flex-row space-y-2">
                {/*
                    <div className="flex flex-col w-auto bg-red-300 justify-items-center md:justify-start md:flex-row space-x-14 space-y-2">
                  */}
                <div className="flex flex-col justify-center md:justify-start md:items-center md:flex-row space-y-2 space-x-1">
                    <div className="relative w-56 mx-auto h-14">
                        <Image src="/img/logo_antapacay_blanco.png" alt="Logo" layout="fill" objectFit="contain" />
                    </div>
                    <div>
                            <button className="p-3 rounded hover:bg-green-700">
                                <a href="https://d-10.winudf.com/b/APK/Y29tLmluc3RhZ3JhbS5hbmRyb2lkXzMyMTQwMzg1OF9kMDJmZjcwZg?_fn=SW5zdGFncmFtX3YyMTQuMS4wLjI5LjEyMF9hcGtwdXJlLmNvbS5hcGs&_p=Y29tLmluc3RhZ3JhbS5hbmRyb2lk&am=kKY7kXnPzZfB1nAaO_iEGA&at=1638470816&k=26cdddb7f197d71f6ebcf82f558b1ff361aa6620&uu=http%3A%2F%2F172.16.61.1%2Fb%2FAPK%2FY29tLmluc3RhZ3JhbS5hbmRyb2lkXzMyMTQwMzg1OF9kMDJmZjcwZg%3Fk%3D3466916e03e7aed6d16c6f23ac63202661aa6620">
                                    <p className="text-sm font-semibold">Descargar Aplicativo Troubleshooting</p>
                                </a>
                            </button>
                        </div>
                    <div className="flex flex-col justify-center px-2 ">
                        <p className="flex flex-row items-center justify-center text-xs font-semibold text-white md:justify-start md:mx-3">Información</p>
                        <div className="flex flex-row items-center justify-center md:justify-start">
                            <LocationMarkerIcon className="w-5 h-5 mx-3 " />
                            <p className="text-xs text-justify">Ed. República, Pasaje Los Delfines 159, Urb. Las Gardenias, Surco, Lima, Lima </p>
                        </div>
                        <div className="flex flex-row items-center justify-center md:justify-start">
                            <PhoneIcon className="w-5 h-5 mx-3 " />
                            <p className="text-xs text-justify">Teléfono</p>
                        </div>
                        
                    </div>
                    {/* 
                      <div className="flex flex-col flex-1 w-full ml-0 bg-green-300 justify- md:w-52">
                      <p className="text-xs font-semibold text-center text-white md:text-left">Informacion</p>
                      <div className="flex flex-row w-full">
                      <LocationMarkerIcon className="w-8 h-full m-1 mt-0"/>
                      <p className="text-xs text-justify">Av. Apoquindo 4001, Piso 18. Los Condes, Santiago, Chile </p>
                      </div>
                      <div className="flex flex-row ">
                      <PhoneIcon className="w-4 h-full m-1 mt-0 "/>
                      <p className="text-xs ">(56-2) 2798 7000</p>
                      </div>
                      </div>
                    */}
                </div>
                <div className="flex items-center justify-center sm:justify-end">
                    <button className="p-3 group rounded-3xl hover:bg-ant-blue-50" onClick={() => handleSignOut(session)}>
                        <div className="flex items-center space-x-1">
                          <div className="w-6 h-6 p-1 bg-white group-hover:bg-ant-blue-50 rounded-xl">
                            <FaPowerOff className="m-auto text-ant-blue-200 group-hover:text-white"/>
                          </div>
                          <p className="text-sm font-semibold group-hover:text-white">Cerrar Sesion</p>
                        </div>
                    </button>
                </div>
            </div>
        )
    }
    return (
        <div className="flex flex-col justify-center px-6 py-5 text-white bg-white shadow-2xl bg-ant-blue-400 md:justify-between md:flex-row space-y-2">
            <div className="flex flex-col justify-center md:justify-start md:items-center md:flex-row space-y-2 space-x-1 md:space-x-10">
                <div className="flex flex-col justify-center w-56 space-y-4">
                    <div className="relative w-56 mx-auto h-14">
                        <Image src="/img/logo_antapacay_blanco.png" alt="Logo" layout="fill" objectFit="contain" />
                    </div>
                    <p className="w-56 text-xs text-justify">
                        {description}
                    </p>
                </div>
                <div className="flex flex-col justify-center px-2 ">
                    <div className="flex flex-row items-center justify-center md:justify-start">
                        <p className="text-xs font-bold text-justify">Areas</p>
                    </div>
                    {
                        levels && levels.map((elem: any) => {
                            return (
                                <Link href={{
                                    pathname: '/especifico',
                                    query: { id: elem.id }
                                }}>
                                    <a>
                                        <div className="flex flex-row items-center justify-center md:justify-start">
                                            <p className="text-xs text-justify">{elem.name}</p>
                                        </div>
                                    </a>
                                </Link>
                            )
                        })
                    }
                </div>
                <div className="flex flex-col justify-center px-2 ">
                    <p className="flex flex-row items-center justify-center text-xs font-semibold text-white md:justify-start md:mx-3">Información</p>
                    <div className="flex flex-row items-center justify-center md:justify-start">
                        <LocationMarkerIcon className="w-5 h-5 mx-3 " />
                        <p className="text-xs text-justify">Ed. República, Pasaje Los Delfines 159, Urb. Las Gardenias, Surco, Lima, Lima </p>
                    </div>
                    <div className="flex flex-row items-center justify-center md:justify-start">
                        <PhoneIcon className="w-5 h-5 mx-3 " />
                        <p className="text-xs text-justify">Teléfono</p>
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-center sm:justify-end">
                <button className="p-3 rounded hover:bg-green-700" onClick={() => handleSignOut(session)}>
                    <div className="flex items-center">
                        <LightningBoltIcon className="h-5" />
                        <p className="text-sm font-semibold">Cerrar Sesion</p>
                    </div>
                </button>
            </div>
        </div >
    )

}

export default Footer;

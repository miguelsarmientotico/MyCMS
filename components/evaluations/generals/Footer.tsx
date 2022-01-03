import Image from 'next/image';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { PhoneIcon, LocationMarkerIcon, LightningBoltIcon } from '@heroicons/react/solid';
import { signOut, useSession } from "next-auth/client"
//import { FaPowerOff } from "@react-icons/all-files/fa/FaPowerOff";

//NIVEL GENERAL
const level = "6";

export const Footer = () => {
  const [session, loading] = useSession();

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
          callbackUrl: process.env.apiURL + `/login`,
          redirect: false
        });
      }
    } catch (err) {
      console.log(err);
    }
  }
  return (
    <div className="fixed left-0 bottom-0 w-full">
      <div className="flex flex-col justify-center px-2 py-2 text-white shadow-2xl bg-footercolor md:justify-between md:flex-row space-y-2">
        <div className="flex flex-col justify-center md:justify-start md:items-center md:flex-row space-y-2 space-x-1 md:space-x-10">
          <div className="flex flex-col justify-center w-56 space-y-4">
            <div className="w-40 mx-auto h-auto">
              <img src="/img/logo2.png" alt="" />
            </div>
          </div>
          <div className="flex flex-col justify-center px-2 ">
            <p className="flex flex-row items-center justify-center text-sm font-bold text-white md:justify-start md:mx-3">Teck Resources Chile Limitada</p>
            <div className="flex flex-row items-center justify-center md:justify-start">
              <LocationMarkerIcon className="w-5 h-5 mx-3 " />
              <p className="text-xs text-justify">Alonso de Córdova 4580, Piso 10, Las Condes, Santiago, Chile</p>
            </div>
            <div className="flex flex-row items-center justify-center md:justify-start">
              <PhoneIcon className="w-5 h-5 mx-3 " />
              <p className="text-xs text-justify">56 2 2 4645700, 56 2 2 4645794</p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center sm:justify-end">
          <button className="p-3 rounded hover:bg-gray-400" onClick={() => handleSignOut(session)}>
            <div className="flex items-center">
              <LightningBoltIcon className="h-5" />
              <p className="text-sm font-semibold">Cerrar Sesion</p>
            </div>
          </button>
        </div>
      </div >
    </div>
  )

}

export default Footer;

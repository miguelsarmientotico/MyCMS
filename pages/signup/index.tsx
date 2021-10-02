import React from 'react';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import Image from 'next/image';
import {XCircleIcon, CheckCircleIcon} from '@heroicons/react/solid';

const SignUp:React.FC = ()=> {
  return (
    <div className="relative">
      <div className="absolute w-full h-screen">
        <Image src="/img/login/fondo1.jpg" alt="Logo" layout="fill" objectFit="cover"  />
      </div>
      <div className="absolute w-full h-screen bg-black bg-opacity-50">
      </div>
      <div className="absolute w-64 h-16 top-8 right-16">
        <Image src="/img/logo2.png" alt="Logo" layout="fill" objectFit="cover"  />
      </div>
      <div className="container relative w-full h-screen py-40 mx-auto ">
        <div className="flex flex-col w-1/3 h-full mx-auto bg-gray-100 shadow-2xl rounded-3xl drop-shadow-2xl">
          <div className="flex items-end justify-center w-full h-20 ">
            <p className="text-3xl font-bold">
              Registro
            </p>
          </div>
          <div className="w-full h-5 ">
          </div>
          <div className="flex flex-col items-center justify-center w-full h-20 ">
            <p className="flex justify-start w-9/12 text-sm antialiased font-semibold">
              Email
            </p>
            <input className="w-9/12 px-3 py-2 text-base font-normal border-2 border-gray-200 rounded-sm focus:outline-none" placeholder="admin@admin.com" disabled/>
          </div>
          <div className="flex flex-col items-center justify-center w-full h-20 ">
            <div className="flex flex-row items-end justify-between w-9/12">
              <p className="flex justify-start text-sm antialiased font-semibold">
                Nueva Contrasena 
              </p>
              <p className="flex justify-start text-xs antialiased font-normal text-green-500">
                Mostrar 
              </p>
            </div>
            <input type="password" className="w-9/12 px-3 py-2 text-base font-normal border-2 border-gray-200 rounded-sm focus:outline-none"/>
          </div>
          <div className="flex flex-col items-center justify-center w-full h-20 ">
            <div className="flex flex-row items-end justify-between w-9/12">
              <p className="flex justify-start text-sm antialiased font-semibold">
                Confirmar Nueva Contrasena
              </p>
              <p className="flex justify-start text-xs antialiased font-normal text-green-500">
                Mostrar 
              </p>
            </div>
            <input type="password"  className="w-9/12 px-3 py-2 text-base font-normal border-2 border-gray-200 rounded-sm focus:outline-none"/>
          </div>
          <div className="flex flex-col items-center justify-center w-full py-5 text-sm space-y-4">
            <div className="flex flex-row items-center justify-start w-7/12 space-x-4">
              <CheckCircleIcon className="w-5 h-5 text-green-400"/>
              <p>
                Un caracter en minuscula
              </p>
            </div>
            <div className="flex flex-row items-center justify-start w-7/12 space-x-4">
              <XCircleIcon className="w-5 h-5 text-red-400"/>
              <p>
                Un caracter en mayuscula
              </p>
            </div>
            <div className="flex flex-row items-center justify-start w-7/12 space-x-4">
              <CheckCircleIcon className="w-5 h-5 text-green-400"/>
              <p>
                Un numero 
              </p>
            </div>
            <div className="flex flex-row items-center justify-start w-7/12 space-x-4">
              <XCircleIcon className="w-5 h-5 text-red-400"/>
              <p>
                Un caracter especial 
              </p>
            </div>
            <div className="flex flex-row items-center justify-start w-7/12 space-x-4">
              <XCircleIcon className="w-5 h-5 text-red-400"/>
              <p>
                Minimo 8 caracteres
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center w-full h-20 ">
            <button className="w-7/12 py-2 text-xl font-bold text-gray-400 border-2 bg-gray-50 rounded-3xl" disabled>
              Actualizacion
            </button>
          </div>
        </div>
      </div>
    </div>
  );

}

(SignUp as PageWithLayoutType).layout = MainLayout;

export default SignUp;

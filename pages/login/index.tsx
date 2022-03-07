import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { UserIcon, LockClosedIcon } from '@heroicons/react/solid';
import { signIn, useSession } from 'next-auth/react';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import CryptoJS, { AES, } from 'crypto-js';
import sha256 from 'crypto-js/sha256';
import hmacSHA512 from 'crypto-js/hmac-sha512';
import Base64 from 'crypto-js/enc-base64';
import Utf8 from 'crypto-js/enc-utf8';
import Hex from 'crypto-js/enc-hex';
import axios from 'axios';
const Login: React.FunctionComponent = () => {
  const [email, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errMsj, setErrMsj] = useState("");
  const router = useRouter()
  const { data: session, status } = useSession();

  useEffect(() => {
    if (session) {
      router.push('/main');
    }
  }, [session, status]);

  const onChangeUsername = (e: React.FormEvent<HTMLInputElement>): void => {
    setUsername(e.currentTarget.value);
  };
  const onChangePassword = (e: React.FormEvent<HTMLInputElement>): void => {
    setPassword(e.currentTarget.value);
  };

  const encryptar = (data: string) => {
    const secret_key = '6pG2PLEFhkowyYqjl9ecMl6e51NLDHJuiLQ6azxu75MILqdsUIW1LCv9B3JGlopq';
    const secret_iv = '9qH2LRYBwkqtyTlju4ymBl7l21VCFQJywZX7jypk91LPGhawYKD7KLq2V9LPrwcx';

    var key = sha256(secret_key).toString(Hex).substr(0, 32); // Use the first 32 bytes (see 2.)
    var iv = sha256(secret_iv).toString(Hex).substr(0, 16);

    // Encryption
    var output = AES.encrypt(data, Utf8.parse(key), {
      iv: Utf8.parse(iv),
    }).toString(); // First Base64 encoding, by default (see 1.)

    var output2ndB64 = Utf8.parse(output).toString(Base64)
    return output2ndB64.toString();
  }

  /**
   * Función para procesar la Autenticación mediante el uso de credenciales
   * @param e Object
   */
  const handleLogin = async (e: any) => {
    e.preventDefault();
    console.log("handleLogin");
    console.log(password);
    console.log(email);
    const res: any = await signIn('credentials',
      {
        password: encryptar(password),
        email: email,
        callbackUrl: `${window.location.origin}/main`,
        redirect: false,
      }
    );
    console.log(res);

    if (res.url == null || res?.error) {
      setErrMsj(res.error)
      console.log("on error");
    }
    if (res.ok && res.url) {
      router.push('/main');
    }
    console.log(res);

  };

  /**
   * * Función para procesar la Autenticación mediante OAuth Azure Active Directory
   */
  const handleLoginAzure = async (e:any) => {
    e.preventDefault();
    const res: any = await signIn('azure-ad-b2c', {
      callbackUrl: `${window.location.origin}/main`,
    })
  }

  const handleKeypress = (e:React.KeyboardEvent<HTMLInputElement>) =>{
    console.log(e.key);
    if(e.key === "Enter") {
      console.log("hola");
      handleLogin(e);
    }
  }

  return (
    <div>
      <Head>
        <title>Login</title>
        <meta name="description" content="Login de la aplicacion" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <div className="flex flex-row w-full h-screen bg-center bg-cover bg-fondo-login">
          <div className="flex-1 hidden md:block">
          </div>
          <div className="relative flex flex-col items-center justify-center flex-1 h-full shadow-2xl bg-bluelogin bg-opacity-80">
            <div className="absolute top-4 right-4 h-14 w-52">
              <Image src="/img/logo.png" alt="Logo" layout="fill" objectFit="cover" />
            </div>
            <div className="flex items-center w-5/6 px-4 py-4 shadow-2xl lg:px-16 lg:py-20 bg-bluelogin rounded-xl sm:w-3/6 bg-opacity-60">
              <form className="flex flex-col min-w-full space-y-4"
                onSubmit={(e) => handleLogin(e)}>
                <div className="my-10">
                  <p className="text-white">
                    Manual Interactivo
                  </p>
                  <p className="font-sans text-2xl antialiased font-bold text-white ">
                    BIENVENIDOS DE VUELTA
                  </p>
                </div>
                <div>
                  <div className="flex flex-row">
                    <UserIcon className="w-5 h-5 mr-2 text-yellow-500" />
                    <p className="text-white">
                      Usuario
                    </p>
                  </div>
                  <input
                    className="min-w-full px-3 py-2 placeholder-white bg-gray-300 rounded-lg bg-opacity-50"
                    id="email"
                    name='email'
                    type="email"
                    placeholder="Ingresa tu usuario"
                    value={email}
                    onChange={onChangeUsername}
                  >
                  </input>
                </div>
                <div>
                  <div className="flex flex-row">
                    <LockClosedIcon className="w-5 h-5 mr-2 text-yellow-500" />
                    <p className="text-white">
                      Contraseña
                    </p>
                  </div>
                  <input
                    className="min-w-full px-3 py-2 placeholder-white bg-gray-300 rounded-lg bg-opacity-50"
                    id="password"
                    type="password"
                    name='password'
                    placeholder="Ingresa tu contraseña"
                    value={password}
                    onChange={onChangePassword}
                    onKeyDown={(e)=>handleKeypress(e)}
                  >
                  </input>
                </div>
                {
                  (<div>
                    <span className="text-xs text-red-600">{errMsj}</span>
                  </div>)
                }
                {
                  /*
                <div>
                  <button
                    className="px-3 py-2 text-center text-white bg-blueloginbutton rounded-md" onClick={(e)=>handleLoginAzure(e)}>
                    Iniciar Sesión con Azure
                  </button>
                </div>
                   **/
                }
                <div>
                  <input className="w-5 h-5 align-middle bg-gray-100 border-transparent rounded-sm opacity-50 " type="checkbox" />
                  <span className="ml-2 text-sm text-white">
                    Recuerdame
                  </span>
                </div>
                <div>
                  <button
                    className="min-w-full px-3 py-2 text-center text-white bg-blueloginbutton rounded-md"
                    type="submit"
                  >
                    Iniciar Sesión
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

(Login as PageWithLayoutType).layout = MainLayout;
export default Login;

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { UserIcon, LockClosedIcon } from '@heroicons/react/solid';
import { signIn, useSession } from 'next-auth/react';
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';

import { encryptarPassword } from 'api/FetchData/evaluations/UserService';
const Login: React.FunctionComponent = () => {
  const [email, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errMsj, setErrMsj] = useState("");
  const router = useRouter()
  const { data: session, status } = useSession();

  useEffect(() => {
    if (session) {
      router.push(`${router?.query?.origin ? decodeURIComponent(router.query.origin + "") : '/main'}`);
    }
  }, [session, status]);

  const onChangeUsername = (e: React.FormEvent<HTMLInputElement>): void => {
    setUsername(e.currentTarget.value);
  };
  const onChangePassword = (e: React.FormEvent<HTMLInputElement>): void => {
    setPassword(e.currentTarget.value);
  };
  /**
   * Función para procesar la Autenticación mediante el uso de credenciales
   * @param e Object
   */

  const isValidForm = () => {
    setErrMsj("");
    let valid = true;
    if (!email) {
      setErrMsj("Campo usuario requerido");
      valid = false;
    } else if (!password) {
      setErrMsj('Campo contraseña requerido')
      valid = false;
    }
    return valid;
  }


  const handleLogin = async (e: any) => {
    e.preventDefault();
    if (isValidForm()) {
      const res: any = await signIn('credentials',
        {
          password: encryptarPassword(password),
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
        redirectLoginSuccess();
      }

    }


  };

  const redirectLoginSuccess = () => {
    let origin = router.query.origin;
    if (origin) {
      let urlOrigin = decodeURIComponent(router.query.origin + "");
      router.push(urlOrigin);
    } else {
      router.push("/main");
    }
  }

  /**
   * * Función para procesar la Autenticación mediante OAuth Azure Active Directory
   */
  const handleLoginAzure = async (e: any) => {
    e.preventDefault();
    const res: any = await signIn('azure-ad-b2c', {
      callbackUrl: `${window.location.origin}/main`,
    })
  }

  const handleKeypress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    console.log(e.key);
    if (e.key === "Enter") {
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
        <div className="flex flex-row w-full h-screen bg-center bg-cover bg-login">
          <div className="flex-1 hidden md:block">
          </div>
          <div className="relative flex flex-col items-center justify-center flex-1 h-full shadow-2xl bg-goldf-blue-hard bg-opacity-80">
            <div className="absolute top-4 right-4 h-24 w-52">
              <Image src="/img/salares-norte-color.svg" alt="Logo" layout="fill" objectFit="fill" />
            </div>
            <div className="flex items-center w-5/6 px-4 py-4 shadow-2xl sm:px-8 2xl:px-16 lg:py-20 bg-goldf-blue-hard rounded-xl sm:w-3/6 bg-opacity-60">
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
                    <UserIcon className="w-5 h-5 mr-2 text-goldf-green-light" />
                    <p className="text-white">
                      Usuario
                    </p>
                  </div>
                  <input
                    className="w-full px-3 py-2 placeholder-white bg-gray-300 rounded-lg bg-opacity-50"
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
                    <LockClosedIcon className="w-5 h-5 mr-2 text-goldf-green-light" />
                    <p className="text-white">
                      Contraseña
                    </p>
                  </div>
                  <input
                    className="w-full px-3 py-2 placeholder-white bg-gray-300 rounded-lg bg-opacity-50"
                    id="password"
                    type="password"
                    name='password'
                    placeholder="Ingresa tu contraseña"
                    value={password}
                    onChange={onChangePassword}
                    onKeyDown={(e) => handleKeypress(e)}
                  >
                  </input>
                </div>

            

                {
                  errMsj && (<div className='w-full'>
                    <span className="px-1.5 py-0.5 text-red-700 bg-red-100 rounded-sm text-xs font-bold  opacity-80">{errMsj}</span>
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
                  <button
                    className="min-w-full px-3 py-2 text-center text-white bg-goldf-green-xlight rounded-md"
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

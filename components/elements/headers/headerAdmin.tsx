import React, {useRef, useState} from 'react';
import {SelectButton} from 'primereact/selectbutton';
import { 
  DotsVerticalIcon,
  BellIcon,
} from '@heroicons/react/solid';
import {Avatar} from 'primereact/avatar';
import {Menu} from 'primereact/menu';
import {Switch} from '@headlessui/react';
import {SunIcon} from '@heroicons/react/solid'
import {MoonIcon} from '@heroicons/react/outline'
import {UpdateTheme} from 'constants/ThemeDark/Theme'
import { useRouter } from 'next/router';
import {LogOut} from 'api/RelengAPI/RelengAPI';
import { useSession } from 'next-auth/client';
const headerAdmin = () => {
  const menu = useRef<any>(null)

  const Router = useRouter();
  const [session, loading] = useSession();
  const items = [
    {
      label: 'Inicio',
      icon: 'pi pi-refresh',
      command: async () => {
        Router.push('/main');
      }
    },
    {
      separator:true
    },
    {
      label: 'Cerrar Sesion',
      icon: 'pi pi-refresh',
      command: async () => {
        await LogOut();
      }
    },

  ];


  const [darkMode, setDarkMode] = useState<boolean>(false);
  React.useEffect(()=>{
    setDarkMode(localStorage.theme==='dark');
  },[]);
 
  React.useEffect(() => {
    if (!session && !loading){
      Router.push("/login");
    } 
  }, [session]);
  return (
    <>
      <div className="flex flex-row flex-none h-8 pr-4 space-x-5">
        {
          /*
             <button className="flex items-center justify-center w-8 h-8 bg-opacity-30">
             <BellIcon className="w-6 h-6 text-yellow-400" />
             </button>
             <button className="flex items-center justify-center w-8 h-8 bg-opacity-30">
             <DotsVerticalIcon className="w-6 h-6 " />
             </button>
           */
        }

        <Switch
          checked={darkMode}
          onChange={()=>{
            setDarkMode(!darkMode);
            darkMode?localStorage.setItem('theme','ligth'):localStorage.setItem('theme','dark');
            console.log('localStoragefin', localStorage.theme);
            if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
              document.documentElement.classList.add('dark')
            } else {
              document.documentElement.classList.remove('dark')
            }
          }}
          className={`${
            darkMode ? 'bg-black' : 'bg-gray-200'
          } relative inline-flex items-center h-8 rounded-full w-14`}
        >
          <span
            className={`${
              darkMode ? 'translate-x-7' : 'translate-x-1'
            } transition ease-in-out duration-200 inline-block w-6 h-6 transform bg-white rounded-full`}
          >
            {darkMode?<MoonIcon/>:<SunIcon/>}
          </span>
        </Switch>
        <Menu model={items} popup ref={menu} id="popup_menu" />
        <button className="flex items-center justify-center w-8 h-8 bg-opacity-30 focus:outline-none" onClick={(event)=>menu.current?.toggle(event)}>
          <Avatar label="A" className="" style={{ backgroundColor: '#9c27b0', color: '#ffffff' }} shape="circle" />
        </button>
      </div>
    </>
  ); 
}

export default headerAdmin;

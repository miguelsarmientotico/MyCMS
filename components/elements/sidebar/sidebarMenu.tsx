import React, {useState} from 'react';
import Image from 'next/image';
import {Avatar} from 'primereact/avatar';
import Link from 'next/link';

interface PropsMenu{
  option:any;
  setOption: any;
  elementsMenu:any;
  onHide?:any;
}

const SidebarMenu:React.FC<PropsMenu> = (props:PropsMenu) => {
  console.log('propsmenu', props);
  return (
    <div className="flex flex-col flex-none  w-72">
      <div className="relative flex-none w-full h-auto ">
        <div className="relative h-8 mx-1 ml-4 w-36 lg:ml-5 lg:mx-3 lg:my-5 lg:h-12 lg:w-44">
          <Image src="/img/salares-norte-color.svg" alt="Logo" layout="fill" objectFit="contain" />
        </div>
      </div>
      {/**Admin*/}
      <div className="flex items-center flex-none w-full h-20 py-1 pl-6 pr-8 placeholder-gray-400 ">
        <div className="flex flex-row items-center w-full h-full bg-pantone-124 bg-opacity-10 rounded-xl dark:text-white dark:bg-pantone-3145 dark:bg-opacity-5">
          <div className="flex flex-row mx-5">
            <Avatar label="A" className="" style={{ backgroundColor: '#9c27b0', color: '#ffffff' }} shape="circle" />
          </div>
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-bold dark:text-white">
              MLP_INCO
            </p>
            <p className="text-xs dark:text-dark-text">
              Admin
            </p>
          </div>
        </div>
      </div>
      {/**Opciones de la Seccion*/}
      <div className="flex-grow w-full px-2 text-xs uppercase mt-7 space-y-1">
        <div>
          <nav className="w-full pl-2 space-y-1">
            {
              props?.elementsMenu!.map((element:any, index:number)=> (
                !element.href?
                  <span className="flex items-center w-full h-8 pl-4 font-semibold text-nunito dark:text-white">
                    {element.name}
                  </span>
                  :
                  <Link href={element.href}>
                    <a>
                    <button 
                      className={`${props!.option === index ? 'bg-pantone-3145 bg-opacity-20 text-pantone-325 dark:text-pantone-3145':'text-pantone-cool-gray-10 dark:text-dark-text'} flex flex-row items-center w-11/12 h-12 pl-4 py-4 rounded-xl hover:bg-black hover:bg-opacity-10 text-nunito space-x-1 focus:outline-none dark:hover:bg-white dark:hover:bg-opacity-10`}
                      onClick={()=> {
                        props!.setOption(index) 
                        props.onHide?props.onHide(false):null;
                      }}
                    >
                      {element.icon}
                      <span>
                        {element.name}
                      </span>
                    </button>
                    </a>
                  </Link>
              ))
            }
          </nav>
        </div>
      </div>
    </div>

  );
}

export default SidebarMenu;

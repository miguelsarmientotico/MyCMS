import React, {useRef, useState} from 'react';
import {MenuIcon} from '@heroicons/react/outline';
import { Sidebar} from 'primereact/sidebar';
import DialogMenuAdmin from 'components/elements/dialogs/DialogMenuAdmin';

interface PropsHeader{
  props: any;
  children: React.ReactNode;
}
const HeaderMenu:React.FunctionComponent<PropsHeader> = ({ props, children}) => {
  return (
    <>
      {/*
      <div className="flex flex-row flex-none h-8 pl-4 pr-4 space-x-5">
        <button className="flex items-center justify-center w-8 h-8 bg-gray-200 rounded-full focus:outline-none " onClick={()=>setVisibleLeft(true)}>
          <MenuIcon className="w-5 h-5" />
        </button>
      </div>
        */}
      <div className="card">
        <Sidebar 
          visible={props?.visible} 
          onHide={() => props?.setVisible(false)}
          className="dark:bg-dark-option-general"
        >
          {children}
        </Sidebar>
      </div>
    </>
  ); 
}

export default HeaderMenu;

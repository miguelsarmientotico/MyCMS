import React from 'react';
interface Props {
  children: React.ReactNode;
  open: boolean;
  onClose: Function;
}

export default function Dialog(props:Props){
  const {open, onClose} = props;
  if(!open){
    return <></>;
  }
  return (
    <div className="fixed inset-0 z-50 flex overflow-auto bg-black bg-opacity-30">
      <div className="absolute right-0 top-1">
        <button className="w-5 h-5" onClick={()=>onClose()}>
          x
        </button>
      </div>
      <div className="relative flex flex-col max-w-full max-h-screen p-8 py-2 m-auto overflow-y-auto bg-white rounded-lg">
        <div>
          {props.children}
        </div>
      </div>
    </div>
  );
}

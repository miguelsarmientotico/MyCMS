import React from 'react';
function addVideo (){
  return (
    <div className="flex flex-col w-full space-y-8">
      <p className="text-xl font-bold text-center text-indigo-500">
        Nuevo Video
      </p>
      <div className="flex flex-row space-x-4">
        <p>
          Seleccione Video:
        </p>
        <input type="file" placeholder="Nombre" className="px-2 border-2 rounded-lg" />
      </div>
      <div className="flex flex-row justify-end space-x-4">
        <button className="px-3 py-1 text-white bg-indigo-500 rounded-2xl">
          Agregar Nivel
        </button>
        <button className="px-4 py-1 text-white bg-red-500 rounded-2xl">
          Cerrar
        </button>
      </div>
    </div>
  );
}
export default addVideo;

import React from 'react';
interface Props{
  levelId: string|null;
  parentId: string|null;
  endpoint: string;
  token: any;
  onclose:() => void;
}
async function postFolder(name:string, levelId:string|null, parentId:string|null, endpoint:string, token: any){ const settings = {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      Authorization: "Bearer "+token.accessToken,
    },
    body: JSON.stringify({
      name:name, 
      level_id: levelId,
      documentType: 1,
      parent_id: parentId,
    })
  };
  try{
    const levelsData = await fetch(endpoint, settings);
    const respuesta= await levelsData.json();
    console.log(levelsData);
    console.log(respuesta);
    return {
      props:{
        data: respuesta.data,
      },
    };
  }
  catch(error){
    console.log("error");
  }
}

function addFolder (props:Props){
  const [newFolder, setNewFolder] = React.useState<string>("");
  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputLevel = event.target.value;
    setNewFolder(inputLevel);
  }
  return (
    <div className="flex flex-col w-full space-y-8">
      <p className="text-xl font-bold text-center text-indigo-500">
        Nuevo Folder
      </p>
      <div className="flex flex-row space-x-4">
        <p>
          Nombre de Folder:
        </p>
        <input 
          type="text" 
          placeholder="" 
          onChange={(event)=>inputHandler(event)}
          className="px-2 border-2 rounded-lg" 
        />
      </div>
      <div className="flex flex-row justify-end space-x-4">
        <button 
          onClick={() => {
            postFolder(newFolder, props.levelId, props.parentId, props.endpoint, props.token);
          }} 
          className="px-3 py-1 text-white bg-indigo-500 rounded-2xl"
        >
          Agregar Folder
        </button>
        <button onClick={props.onclose} className="px-4 py-1 text-white bg-red-500 rounded-2xl">
          Cerrar
        </button>
      </div>
    </div>
  );
}
export default addFolder;

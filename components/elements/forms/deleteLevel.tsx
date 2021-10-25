import React from 'react';
interface Props{
  parentId: string;
  endpoint: string;
  token: any;
  onclose:() => void;
}
async function postLevel(name:string, parentId:string, endpoint:string, token: any){ const settings = {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      Authorization: "Bearer "+token.accessToken,
    },
    body: JSON.stringify({name:name, parent_id:parentId})
  };
  try{
    const levelsData = await fetch(endpoint, settings);
    const respuesta= await levelsData.json();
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

function deleteLevel (props:Props){
  const [newLevel, setNewLevel] = React.useState<string>("");
  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputLevel = event.target.value;
    setNewLevel(inputLevel);
  }
  return (
    <div className="flex flex-col w-full space-y-8">
      <p className="text-xl font-bold text-center text-indigo-500">
        Nuevo Nivel
      </p>
      <div className="flex flex-row space-x-4">
        <p>
          Nombre de Nivel:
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
            postLevel(newLevel, props.parentId, props.endpoint, props.token);
          }} 
          className="px-3 py-1 text-white bg-indigo-500 rounded-2xl"
        >
          Agregar Nivel
        </button>
        <button onClick={props.onclose} className="px-4 py-1 text-white bg-red-500 rounded-2xl">
          Cerrar
        </button>
      </div>
    </div>
  );
}
export default deleteLevel;

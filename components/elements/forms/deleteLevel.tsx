import React from 'react';
interface Props{
  id: string;
  name: string;
  endpoint: string;
  token: any;
  onclose:() => void;
}
async function postLevel(id:string, endpoint:string, token: any){ 
  const settings = {
    method: 'DELETE',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      Authorization: "Bearer "+token.accessToken,
    },
  };
  try{
    console.log(`${endpoint}/${id}`);
    const levelsData = await fetch(`${endpoint}/${id}`, settings);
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
  return (
    <div className="flex flex-col w-full space-y-8">
      <p className="text-xl font-bold text-center text-indigo-500">
        Esta Seguro que desea eliminar el nivel {`${props.name}`}?
      </p>
      <div className="flex flex-row justify-end space-x-4">
        <button 
          onClick={() => {
            postLevel(props.id, props.endpoint, props.token);
          }} 
          className="px-3 py-1 text-white bg-indigo-500 rounded-2xl"
        >
          Eliminar
        </button>
        <button onClick={props.onclose} className="px-4 py-1 text-white bg-red-500 rounded-2xl">
          Cerrar
        </button>
      </div>
    </div>
  );
}
export default deleteLevel;

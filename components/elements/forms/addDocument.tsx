import React from 'react';
interface Props{
  parentId: string;
  token: any;
  onclose:() => void;
}
//application/pdf
//image/png
async function postFile(file:File, parentId:string, token: any){ 
  const formData = new FormData();
  console.log("tipo de documento: "+file.type);
  formData.append("file", file);
  console.log("file", file);
  formData.append("parent_id", parentId);
  formData.append("documentType", "3");
  formData.append("level_id", '');
  const settings = {
    method: 'POST',
    headers: {
      Authorization: "Bearer "+token.accessToken,
    },
    body: formData
  };
  try{
    const levelsData = await fetch(process.env.RELENG_API_HOST+"createFilesStorage", settings);
    const respuesta= await levelsData.json();
    console.log("respuesta");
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

function addDocument (props:Props){
  const [selectedFile, setSelectedFile] = React.useState<File>();
  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileList =event.target.files;
    if(!fileList) return;
    setSelectedFile(fileList[0]);
  }
  console.log("fasfffff:w");
  return (
    <div className="flex flex-col w-full space-y-8">
      <p className="text-xl font-bold text-center text-indigo-500">
        Nuevo Documento
      </p>
      <div className="flex flex-row space-x-4">
        <p>
          Seleccione Documento:
        </p>
        <input 
          type="file" 
          onChange={(event)=>inputHandler(event)}
          className="px-2 border-2 rounded-lg" 
        />
      </div>
      <div className="flex flex-row justify-end space-x-4">
        <button 
          onClick={() => {
            if(selectedFile){
              postFile(selectedFile, props.parentId, props.token);
            }
            else{
              console.log("no hay archivo")
            }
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
export default addDocument;

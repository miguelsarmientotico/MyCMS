import React from 'react';
import {Dialog} from 'primereact/dialog';
import {GetToken} from 'api/RelengAPI/RelengAPI';
import {DialogLoading} from 'components/elements/dialogs/DialogLoading';

interface Props{
  parentId: string;
  endpoint: string;
  token: any;
  onclose:() => void;
}

//postLevel(newLevel, addLevelParams.levelParams.parent_id.toString());
async function postLevel(name:string, addLevelParams:AddLevel){ 
  console.log("agregando el nivel");
  //console.log("historial",addLevelParams.history);
  //console.log("numero de orden",addLevelParams.history.length);

  //console.log("parametros",addLevelParams.history[0]);
  //console.log("parametros",addLevelParams.history[addLevelParams.history.length-1]);
  let parentId:string|null = addLevelParams.history[addLevelParams.history.length-1].id;
  parentId===""?parentId=null:null;
  //console.log(document.cookie);
  //console.log("name",name)
  //console.log("parentid",parentId)
  const token = await GetToken();
  //console.log("token", token)
  const settings = {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      name:name, 
      parent_id: parentId
    })
  };
  console.log("settings", settings);
  try{
    const levelsData = await fetch(`${process.env.RELENG_API_HOST}createLevel`, settings);
    console.log("levelsData", levelsData);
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

interface AddLevel{
  levelParams: any;
  funcionVer: any;
  estado: boolean
  cambioEstado: any;
  history: any;
  updateHistory: any;
  actualizar: any
}

//postLevel(newLevel, addLevelParams.levelParams.parent_id.toString());
const renderFooter = (newLevel:any, addLevelParams: any, setDialogState: any, SetError:any) => {
  return (
      <div className="flex flex-row justify-end space-x-4">
        <button 
          onClick={async() => {
            if(!newLevel) {
              SetError('errorNameLevel');
              return ;
            }
            setDialogState(true);
            const response = await postLevel(newLevel, addLevelParams);
            console.log("response",response);
            await addLevelParams.actualizar();
            setDialogState(false);
            addLevelParams.cambioEstado(false);
          }} 
          className="px-4 py-1 text-white rounded-lg bg-pantone-325"
        >
          Crear 
        </button>
        <button 
          onClick={()=>{
            addLevelParams.cambioEstado(false);
          }} 
          className="px-4 py-1 text-white rounded-lg bg-pantone-1725"
        >
          Cerrar
        </button>
      </div>
  );
}

const DialogAddLevel = (addLevelParams: AddLevel) => {
  const initialError: any = {
    errorNameLevel: {
      message: "Ingrese el nuevo Nivel",
      state: false
    }
  };
  const [error, setError] = React.useState<any>(initialError);

  const [newLevel, setNewLevel] = React.useState<string>("");
  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputLevel = event.target.value;
    setNewLevel(inputLevel);
  }
  const [dialogState, setDialogState] = React.useState<boolean>(false);

  const SetError = (name: string) => {
    setError({
      ...error,
      [name]:{
        message: error[name].message,
        state: true
      }
    });
  }
  return (
    <>
      <DialogLoading
        dialogState={dialogState}
      />
      <Dialog 
        header="Nuevo Nivel" 
        draggable={false}
        visible={addLevelParams.estado} 
        onHide={() => addLevelParams.cambioEstado(false)} 
        breakpoints={{'960px': '75vw'}} 
        style={{width: '40vw'}} 
        footer={renderFooter(newLevel, addLevelParams, setDialogState, SetError)}
        baseZIndex={10}
      >
        <div className="flex flex-col w-full space-y-8">
          <div className="flex flex-col w-full space-y-1">
            <div className="flex flex-row justify-between space-x-4">
              <p>
                Nombre de Nivel:
              </p>
              <input 
                type="text" 
                placeholder="" 
                onChange={(event)=>inputHandler(event)}
                className="px-2 border-2 rounded-lg flex-1" 
              />
            </div>
            {error['errorNameLevel'].state &&<span className="text-xs text-right text-red-500">* {error['errorNameLevel'].message}</span>}
          </div>
        </div>

      </Dialog>
    </>
  );
}

export default DialogAddLevel;

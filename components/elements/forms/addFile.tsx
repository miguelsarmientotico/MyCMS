import React from 'react';
import axios from 'axios';
interface Props{
  parentId: string;
  token: any;
  onclose:() => void;
}
//Documentos
//application/pdf
//Video
//video/mp4
//video/avi
//video/webm
//Imagenes
//image/png
//image/x-icon
//image/bmp
//image/gif
//image/webp
//image/jpeg
//Audio
//audio/basic
//audio/aiff
//audio/mpeg
//application/ogg
//audio/midi
//audio/wave
//Zip
//application/x-gzip
//application/zip
//application/x-rar-compressed

const audio:string = "audio/basic,audio/aiff,audio/mpeg,application/ogg,audio/midi,audio/wave";
const video:string = "video/mp4,video/avi,video/webm";
const document:string = "application/pdf";
const compress:string = "application/x-gzip,application/zip,application/x-rar-compressed";
const image:string = "image/png,image/x-icon,image/bmp,image/gif,image/webp,image/jpeg";

const IdTypeDocument = (typefile:string):number => {
  if(document.includes(typefile))
    return 2;
  if(video.includes(typefile))
    return 3;
  if(audio.includes(typefile))
    return 0;
  if(compress.includes(typefile))
    return 0;
  if(image.includes(typefile))
    return 5;
  return 0;
}

async function postFile(file:File, parentId:string, token: any, setProgressLoadFile:any){ 
  const formData = new FormData();
  const documentType:number = IdTypeDocument(file.type);
  console.log("tipo de documento: "+file.type);
  formData.append("file", file);
  console.log("file", file);
  formData.append("parent_id", parentId);
  formData.append("documentType", `${documentType}`);
  formData.append("level_id", '');
  try{
    //const levelsData = await fetch(process.env.RELENG_API_HOST+"createFilesStorage", settings);
    const levelsData = await axios.post(`${process.env.RELENG_API_HOST}createFilesStorage`, formData, {
      headers: {'Authorization': `Bearer ${token.accessToken}`},
      onUploadProgress: function(progressEvent:any) {
        let percentCompleted = Math.round((progressEvent.loaded * 100)/progressEvent.total);
        setProgressLoadFile(percentCompleted);
        console.log(progressEvent.loaded);
      }
    })
    const respuesta= await levelsData.data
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

function addFile (props:Props){
  const selectUpload = React.useRef<any>();
  const [selectedFile, setSelectedFile] = React.useState<File>();
  const [progressLoadFile, setProgressLoadFile] = React.useState<number>(0);
  const inputHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const fileList =event.target.files;
    if(!fileList) return;
    setSelectedFile(fileList[0]);
  }
  console.log("fasfffff:w");
  return (
    <div className="flex flex-col w-full ">
      <p className="text-xl font-bold text-center text-indigo-500">
        File Upload
      </p>
      <div className="flex flex-col justify-center mt-2 w-80">
        {selectedFile && <>
          <p className="my-1 text-center">
            Uploading
          </p>
          <div className="flex flex-row items-center h-6 my-2 bg-indigo-100">
            <div className="w-10/12 h-2 bg-gray-400 rounded-lg" > 
              <div className={`w-${Math.round((12*progressLoadFile)/100)}/12 h-full bg-blue-400 rounded-lg`}/>
            </div>
            <p className="w-2/12 text-center">
              {progressLoadFile}%
            </p>
          </div>
          <p className="text-center bg-blue-200">
            {selectedFile!.name}
          </p>
        </>}
        <input 
          type="file" 
          onChange={(event)=>inputHandler(event)}
          className="hidden px-2 border-2 rounded-lg" 
          accept="image/*,.pdf,video/*"
          ref={node => selectUpload.current = node}
        />
        <button
          onClick={()=>selectUpload.current.click()}
          className="px-2 py-1 mt-4 text-white bg-green-500 rounded-2xl"
        >
          Seleccione Archivo
        </button>
      </div>
      <div className="flex flex-row justify-end pt-6 pb-4 space-x-4">
        <button 
          onClick={() => {
            if(selectedFile){
              postFile(selectedFile, props.parentId, props.token, setProgressLoadFile);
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
export default addFile;

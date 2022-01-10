import React from 'react';
import {Level} from 'types/fileManager'
import {File} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';
import VideoPlay from './../videos/VideoPlay';

interface PropsFile{
  levelParams: Level
  fileParams: File
  estado: any
  cambioEstado: any
  history: any
  updateHistory: any
  actualizar: any
}

const DialogViewVideo = (propsFile:PropsFile) =>{
  return(
    <>
      <Dialog 
        header={propsFile.fileParams.name} 
        visible={propsFile.estado} 
        onHide={() => propsFile.cambioEstado(false)} 
        breakpoints={{'960px': '75vw'}} 
      >
        <VideoPlay src={propsFile.fileParams.file_url!}/>
      </Dialog>
    </>
  );
}
export default DialogViewVideo;
/*
export default function DialogViewVideo(props: PropsDialogViewVideo){
  const {src, open, onClose} = props;
  return (
    <Dialog open={open} onClose={()=>onClose()}>
      <VideoPlay src={src}/>
    </Dialog>
  );
}
 */

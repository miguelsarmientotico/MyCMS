import React from 'react';
import {Level} from 'types/fileManager'
import {File} from 'types/fileManager'
import {Dialog} from 'primereact/dialog';
import AllPages from 'components/elements/documents/pdf/all-pages';

interface PropsFile{
  levelParams: Level
  fileParams: File
  estado: any
  cambioEstado: any
  history: any
  updateHistory: any
  actualizar: any
}

const DialogViewDocument = (propsFile:PropsFile) =>{
  return(
    <>
      <Dialog 
        header={propsFile.fileParams.name} 
        visible={propsFile.estado} 
        onHide={() => propsFile.cambioEstado(false)} 
        breakpoints={{'960px': '75vw'}} 
        style={{width: '50vw'}} 
      >
        <AllPages pdf={propsFile.fileParams.file_url}/>
      </Dialog>
    </>
  );
}

export default DialogViewDocument;
/*
          <DialogLocal open={dialogStatePDF} onClose={dialogClosePDF}>
            <AllPages pdf={URLpdf}/>
          </DialogLocal>
          <DialogLocal open={dialogState} onClose={dialogClose}>
            <VideoPlay src={URLVideo}/>
          </DialogLocal>

          <DialogLocal open={dialogStateAddLevel} onClose={dialogCloseAddLevel}>
            <AddLevel onclose={dialogCloseAddLevel} parentId={enlaceHistory[enlaceHistory.length-1].id} endpoint={endpointsLevel.post} token={session}/>
          </DialogLocal>
          <DialogLocal open={dialogStateAddFolder} onClose={dialogCloseAddFolder}>
          </DialogLocal>
          <DialogLocal open={dialogStateAddDocument} onClose={dialogCloseAddDocument}>
            <AddFile onclose={dialogCloseAddDocument} parentId={enlaceHistory[enlaceHistory.length-1].id}  token={session} />
          </DialogLocal>
          <DialogLocal open={dialogStateAddVideo} onClose={dialogCloseAddVideo}>
            <AddVideo />
          </DialogLocal>
 */

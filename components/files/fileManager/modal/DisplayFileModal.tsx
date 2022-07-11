import PDFViewer from 'components/PDFViewer'
import { Dialog } from 'primereact/dialog'
import React from 'react'
import ReactPlayer from 'react-player'
import { TIPO_DOCUMENTO_ARCHIVO, TIPO_DOCUMENTO_VIDEO } from 'types/FolderTypes'
import { FilesStructure } from 'types/UsefullTypes'

interface DisplayProps {
  file: FilesStructure | undefined,
  visible: boolean,
  setVisible: React.Dispatch<React.SetStateAction<boolean>>
}

const DisplayFileModal = ({ file, visible, setVisible }: DisplayProps) => {
  if (file?.documentType == TIPO_DOCUMENTO_ARCHIVO) {
    return (
      <>{visible && <PDFViewer fileInfo={file} closeModal={setVisible} visible={visible} />}</>
    )
  }
  else if (file?.documentType == TIPO_DOCUMENTO_VIDEO) {
    return (
      <Dialog
        visible={visible}
        onHide={() => { setVisible(false) }}
        header={<div className='text-xl font-semibold'>{file.tag}</div>}
        className="w-w70" >
        <ReactPlayer url={file.file_url} config={{ file: { attributes: { controlsList: 'nodownload' } } }} controls={true} width="100%" height="100%"></ReactPlayer>
      </Dialog>
    )
  } else {
    return null
  }
}

export default DisplayFileModal
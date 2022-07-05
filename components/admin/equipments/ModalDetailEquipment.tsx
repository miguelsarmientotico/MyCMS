import { getEquipoAndDetailsFiles } from "api/FetchData/rest/InteractivosFetch";
import { CustomButtonShowLink } from "components/elements/buttons/CustomButtonActionsBody";
import { HeaderModal } from "components/elements/modals/ComponentsModal";
import CustomPDFViewer from "components/utils/CustomPDFViewer";
import { useGetCustomSession } from "hooks/useCustomSession";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import ReactPlayer from "react-player";

interface PropsDocuments {
  files: any;
}
const empty = {
  url: "",
  title: "",
}
const Documents = ({ files }: PropsDocuments) => {
  let checkeds: any = [];


  const [visible, setVisible] = useState(false);
  const [currentPdf, setCurrentPdf] = useState(empty);


  const hidePdf = () => {
    setVisible(false);
  }

  const openPdf = (file: any) => {
    let data = {
      url: file.file_url,
      title: file.description,
    }
    setCurrentPdf(data);
    setVisible(true)
  }
  if (files.length > 0) {
    return (
      <div>
        <div className="font-bold mb-2">Documentos Asociados</div>
        <CustomPDFViewer visible={visible} close={hidePdf} resource={currentPdf} />
        {
          files?.map((rows: any) => {
            let currentParent = rows?.parent.id;
            let viewToReturn: any = null;
            if (!checkeds.includes(currentParent)) {
              viewToReturn = (
                <>
                  <div className="bg-colorbottom1 text-white px-1 py-0.5 text-normal uppercase">
                    {rows?.parent?.name}
                  </div>
                  <div className="">
                    {
                      files?.map((file: any) => {
                        if (file.documentType == 2 && file?.parent.id == currentParent) {
                          return (
                            <div>
                              <div className='cursor-pointer py-0.5 hover:bg-gray-200' onClick={() => {
                                openPdf(file);
                              }}>
                                <div className='flex flex-row items-center'>

                                  <div className='h-8 w-8' style={{ overflowY: "hidden", border: "solid 1px #cccccc" }}>
                                    <img className="" style={{ width: "100%", height: "100%", objectFit: "contain", background: "white" }} src={file.cover_url ? file.cover_url : "/img/document.png"} ></img>
                                  </div>

                                  <div className="ml-1 text-sm">
                                    {file.description}
                                  </div>
                                </div>

                              </div>
                              <hr></hr>
                            </div>
                          )
                        }
                      })
                    }

                  </div>
                </>
              )
            }
            checkeds.push(currentParent)
            return viewToReturn;
          })
        }
      </div>
    )
  }

  return <></>

}

const ModalMultimedia = ({ multimedia, visible, close }: any) => {

  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={close} />
      </div>
    );
  }

  return <Dialog dismissableMask={true} draggable={false} header="Recurso Multimedia" visible={visible} className='w-11/12 md:w-7/12 m-5' onHide={close}>
    <div className='space-y-3 bg-gray-100'>
      <div className='flex items-center justify-center align-center'>
        {
          multimedia.tipo == 0 ?

            <ReactPlayer url={multimedia.link} controls={true} width="100%" height="100%" className=""></ReactPlayer>

            :
            <div className='flex items-center justify-center align-center' style={{ minHeight: "24rem" }}><img src={multimedia.link} /></div>

        }
      </div>
      <div className='flex m-3 p-3 absolute bottom-0 right-0'>
        <button className='text-white bg-green-500 rounded-md hover:bg-green-600 p-1 m-2'
          onClick={close}>
          Cerrar
        </button>
      </div>
    </div>
  </Dialog>
}


const ModalDetailEquipment = ({ equipment, visible, close }: any) => {

  const [multimedia, setMultimedia] = useState({ link: '', tipo: 0 })
  const [displayMultimedia, setDisplayMultimedia] = useState(false);

  const [documents, setDocuments] = useState<any>([]);
  const session = useGetCustomSession();

  const checkValidDate = (input: string | undefined | null) => {
    if (input != null && input) {
      if (input.trim() != "")
        return true;
    }
    return false;
  }

  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={closeModal} />
      </div>
    );
  }

  const title = () => {
    if (equipment?.code) {
      return `${equipment?.name} (${equipment.code})`
    }
    return equipment?.name;
  }
  const header = <HeaderModal title={title()} />

  const openImageMain = () => {
    if (checkValidDate(equipment?.main)) {
      console.log(equipment)
      setDisplayMultimedia(true);
      setMultimedia({ link: equipment?.main + '', tipo: 1 })
    }
  }
  const openImageCover = () => {
    if (checkValidDate(equipment?.cover)) {
      setDisplayMultimedia(true);
      setMultimedia({ link: equipment?.cover + '', tipo: 1 })
    }
  }
  const openImageVideo = () => {
    if (checkValidDate(equipment?.video_imagen)) {
      setDisplayMultimedia(true);
      setMultimedia({ link: equipment?.video_imagen + '', tipo: 1 })
    }
  }

  const openImageGift = () => {
    if (checkValidDate(equipment?.gift)) {
      setDisplayMultimedia(true);
      setMultimedia({ link: equipment?.gift + '', tipo: 1 })
    }
  }
  const openVideo = () => {
    if (checkValidDate(equipment?.video)) {
      setDisplayMultimedia(true);
      setMultimedia({ link: equipment?.video + '', tipo: 0 })
    }
  }

  const closeModal = () => {
    close();
    setDocuments([]);
  }

  const getDocuments = async (id: any) => {

    const files = await getEquipoAndDetailsFiles(equipment?.id, session?.accessToken);
    setDocuments(files);
  }
  useEffect(() => {
    if (visible) {
      getDocuments(equipment?.id);
    }

  }, [visible])

  return (
    <div>
      <Dialog dismissableMask={true} draggable={false} header={header} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={closeModal}>
        <div className='space-y-3 p-2'>
          <div><span className='font-bold'>Nombre Ingles </span><span className='font-medium'> {equipment?.name_english}</span></div>
          <div><span className='font-bold'>Codigo </span><span className='font-medium'> {equipment?.code}</span></div>
          <div>
            <span className='font-bold'>URL Interactivo </span>
            <span className='font-medium'> {checkValidDate(equipment?.url_iteractivo) ? <CustomButtonShowLink
              href={{
                pathname: "/interactivo/despiece",
                query: { equipo_id: equipment?.id }
              }}
              label={equipment?.url_iteractivo}
              target_blank={true}
            /> : "No tiene una URL agregada"}</span>

          </div>
          <div className="mb-5">
            <div className="font-bold">Descripción 1</div>
            <div dangerouslySetInnerHTML={{ __html: equipment?.description_1 }} />
          </div>
          <div>
            <div className="font-bold">Descripción 2</div>
            <div dangerouslySetInnerHTML={{ __html: equipment?.description_2 }} />
          </div>
          <hr></hr>
          <div className="space-y-2 space-x-2">
            <Button disabled={!checkValidDate(equipment.main)} label="IMAGEN PRINCIPAL" icon="pi pi-eye" className="p-button-sm text-xs " onClick={openImageMain} />
            <Button disabled={!checkValidDate(equipment.cover)} label="IMAGEN COVER" icon="pi pi-eye" className="p-button-sm text-xs " onClick={openImageCover} />
            <Button disabled={!checkValidDate(equipment.gift)} label="IMAGEN GIFT" icon="pi pi-eye" className="p-button-sm text-xs " onClick={openImageGift} />
            <Button disabled={!checkValidDate(equipment.video_imagen)} label="VIDEO IMAGEN" icon="pi pi-eye" className="p-button-sm text-xs " onClick={openImageVideo} />
            <Button disabled={!checkValidDate(equipment.video)} label="VIDEO" icon="pi pi-eye" className="p-button-sm text-xs " onClick={openVideo} />
          </div>


          <Documents files={documents} />



        </div>
      </Dialog>
      <ModalMultimedia multimedia={multimedia} visible={displayMultimedia} close={() => setDisplayMultimedia(false)}></ModalMultimedia>

    </div>
  )
}

export default ModalDetailEquipment

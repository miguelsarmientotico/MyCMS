import React, { useState } from 'react'
import { OverlayPanel } from 'primereact/overlaypanel';
import { useRouter } from 'next/router';

import PDFViewer from 'components/PDFViewer';

interface PropsMenuOverlay {
  refer: any;
  files: any[];
}
const MenuOverlay = ({ refer, files }: PropsMenuOverlay) => {
  const router = useRouter();
  //Flags
  const [openModal, setOpenModal] = useState(false);
  const [myFile, setMyFile] = useState<any>();
  let checkeds: any = [];

  return (
    <OverlayPanel ref={refer} id="overlay_panel" style={{ width: '80vw' }} className="z-100">
      {openModal && <PDFViewer visible={openModal} closeModal={setOpenModal} fileInfo={myFile} />}
      <div className='overflow-y-auto' style={{ maxHeight: '60vh' }}>
        <div>
          {
            files?.map((rows: any) => {
              let currentParent = rows?.parent.id;
              let viewToReturn: any = null;
              if (!checkeds.includes(currentParent)) {
                viewToReturn = (
                  <>
                    <div className="bg-colorbottom1 text-white px-1 py-0.5 text-lg uppercase">
                      {rows?.parent?.name}
                    </div>
                    <div className="">
                      {
                        files?.map((file: any) => {
                          if (file.documentType == 2 && file?.parent.id == currentParent) {
                            return (
                              <div>
                                <div className='cursor-pointer py-0.5 hover:bg-gray-200' onClick={() => {
                                  setOpenModal(true);
                                  setMyFile(file);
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
      </div>
    </OverlayPanel>
  )
}

export default MenuOverlay
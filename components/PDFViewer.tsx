//import { Viewer, DocumentLoadEvent } from '@react-pdf-viewer/core';
//import { defaultLayoutPlugin, SidebarTab } from '@react-pdf-viewer/default-layout';
//import '@react-pdf-viewer/core/lib/styles/index.css';
//import '@react-pdf-viewer/default-layout/lib/styles/index.css';
//import { Worker } from '@react-pdf-viewer/core';
import Link from 'next/link'

interface Input{
  closeModal: any;
  fileInfo: any;
};

//https://unpkg.com/pdfjs-dist@2.6.347/build/pdf.worker.min.js
export const PDFViewer = ({ closeModal, fileInfo}:Input) => {
    const renderToolbar = (Toolbar: (props: any) => JSX.Element) => (
        <Toolbar>
            {(slots: any) => {
                const {
                    CurrentPageInput,
                    CurrentScale,
                    NumberOfPages,
                    ZoomIn,
                    ZoomOut,
                    EnterFullScreen,
                } = slots;
                return (
                    <div className="grid grid-cols-3 justify-items-stretch">
                        <div className="justify-self-center grid grid-cols-3">
                            <div style={{ padding: '0px 2px' }}>
                                <ZoomOut>
                                  {(props:any) => (
                                        <button onClick={props.onClick}>

                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#006c84">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
                                            </svg>
                                        </button>
                                    )}
                                </ZoomOut>
                            </div>
                            <div style={{ padding: '0px 2px' }}>
                              <CurrentScale>{(props:any) => <span>{`${Math.round(props.scale * 100)}%`}</span>}</CurrentScale>
                            </div>
                            <div style={{ padding: '0px 2px' }}>
                                <ZoomIn>
                                  {(props:any) => (
                                        <button onClick={props.onClick} >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#006c84">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                            </svg>
                                        </button>
                                    )}
                                </ZoomIn>
                            </div>
                        </div>

                        <div className="justify-self-center grid grid-cols-3">
                            <div style={{ padding: '0px px', width: '3rem' }}>
                                <CurrentPageInput />
                            </div>
                            <div style={{ padding: '0px 2px' }}>
                                / <NumberOfPages />
                            </div>
                        </div>
                        <div className="justify-self-center grid grid-cols-3">
                            <EnterFullScreen>
                              {(props:any) => (
                                    <button className="flex" onClick={props.onClick} >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#006c84">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                                        </svg>
                                    </button>
                                )}
                            </EnterFullScreen>
                        </div>
                    </div>
                );
            }}
        </Toolbar>
    );
    //const handleDocumentLoad = (e: DocumentLoadEvent) => {
        //const { activateTab } = defaultLayoutPluginInstance;
//
        //// Activate the bookmark tab whose index is `1`
        //activateTab(0);
    //};
    //const defaultLayoutPluginInstance = defaultLayoutPlugin({
        //renderToolbar,
        //sidebarTabs: defaultTabs => [
            //// Remove the attachments tab (\`defaultTabs[2]\`)
            ////defaultTabs[0], // Bookmarks tab
            //defaultTabs[0], // Thumbnails tab
        //],
    //});

    return (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black bg-opacity-50">
            <div className="z-50 w-11/12 bg-white h-5/6">
                {/*Titulo*/}
                <div className="grid grid-cols-12 gap-4 justify-items-stretch">
                    <div className="flex mt-5 ml-4 col-span-10">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="#006c84">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        <p className="text-2xl font-semibold text-colorbottom1">{fileInfo.tag}</p>
                    </div>
                    <div className=" mt-7">
                        <a href={fileInfo.file_url} target="_blank" rel="noopener noreferrer" className="flex border-2 border-green-700 rounded">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#006c84">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            <span>Descargar</span>
                            
                        </a>
                    </div>
                    <div className="w-8 h-8 mt-3 mr-4 rounded bg-colorbottom1 justify-self-end">
                        <button onClick={() => { closeModal(false) }}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 20 20" fill="white">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </div>
                </div>
                {/*PDF Viewer*/}
                <div className="w-full h-full mt-3">
                    {
                        //<><Worker workerUrl="https://relengcorp.com/wp-content/uploads/pdf.worker.min.js">
                            //<Viewer
                                //fileUrl={fileInfo.file_url}
                                //defaultScale={1}
                                //onDocumentLoad={handleDocumentLoad}
                                //plugins={[
                                    //defaultLayoutPluginInstance
                                //]} />
                        //</Worker></>
                    }
                </div>

            </div>

        </div>
    )
}
export default PDFViewer;

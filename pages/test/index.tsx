import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import { DragEvent, useEffect, useState } from 'react';
import { InputText } from 'primereact/inputtext';
import FileToUpload from './FileToUpload';
import { useSession } from 'next-auth/client';
import { ProgressBar } from 'primereact/progressbar';

const VIDEO = "0";
const IMG_GIFT = "1";
const IMG_MAIN = "2";
const IMG_MIN = "3";
const ONLY_DATA = "4";
const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczpcL1wvdGVjay1wcnVlYmEtdjIucmVsZW5nY29ycC5jb21cL2FwaVwvbG9naW4iLCJpYXQiOjE2NDA4NzAxNjQsImV4cCI6MTY0MDg3Mzc2NCwibmJmIjoxNjQwODcwMTY0LCJqdGkiOiIwRkZCMzQ3Zk1jYWZpMG5PIiwic3ViIjoyLCJwcnYiOiIyM2JkNWM4OTQ5ZjYwMGFkYjM5ZTcwMWM0MDA4NzJkYjdhNTk3NmY3IiwiaWQiOjIsIm5hbWUiOiJ1c3VhcmlvIGFkbWluaXN0cmFkb3IiLCJlbWFpbCI6ImFkbWluQGFkbWluLmNvbSIsInJvbGVzIjpbeyJzbHVnIjoiYWRtaW4iLCJmdWxsLWFjY2VzcyI6MH1dfQ.B-8YqK15EYfNpwW2ZnyQxFj-yImWWAJhRBCN25i7zRQ"

const TestInteractivo: React.FunctionComponent = () => {
  const [session, loading] = useSession();
  const [dropZoneActive, setDropZoneActive] = useState(false);
  const [files, setFiles] = useState<File | null>();
  const [code, setCode] = useState('')
  const [desc1, setDesc1] = useState('')
  const [desc2, setDesc2] = useState('')
  const [name, setName] = useState('')
  const [nameEng, setNameEng] = useState('')
  const [fileID, setFileID] = useState('')
  const [updateType, setUpdateType] = useState('');
  const [viewProgress, setViewProgress] = useState(false);
  const [progressStatus, setprogressStatus] = useState();

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    /*let array: any[] = [];
    for (var i = 0; i < e.dataTransfer.files.length; i++) {
      array.push(e.dataTransfer.files.item(i));
    }*/
    let file0: any = e.dataTransfer.files.item(0)
    setFiles(e.dataTransfer.files.item(0))
    setFilesToUpload(new FileToUpload(file0, "121", "Bearer " + token, 'new_video', setprogressStatus));
  }
  const [filesToUpload, setFilesToUpload] = useState<FileToUpload>();


  return (
    <div>
      <div>
        <div
          onDragOver={(e: any) => { setDropZoneActive(true); e.preventDefault(); }}
          onDragLeave={(e: any) => { setDropZoneActive(false); e.preventDefault(); }}
          onDrop={(event: DragEvent<HTMLDivElement>) => { handleDrop(event) }}
          className={`border-dashed border-2 border-gray-400 mt-3 max-w-2xl m-auto p-8 rounded-lg flex flex-col items-center 
          ${dropZoneActive ? 'border-gray-600' : ''}`}
        >
          {
            files ?
              <div>
                <div className='text-gray-400'>
                  <i className='pi pi-file' style={{ 'fontSize': '5em' }} />
                  {files.name}
                </div>
              </div>
              :
              <>
                <i className='pi pi-video text-gray-400' style={{ 'fontSize': '5em' }} />
                <span className='text-2xl text-gray-400'>Arrastra y suelta aquí</span>
              </>
          }
        </div>
        <button className='text-white bg-red-500 p-3' onClick={() => { setFiles(null) }}> Limpiar</button>
        <button className='text-white bg-green-500 p-3' onClick={() => { filesToUpload?.uploadFile() }}> Subir</button>
      </div>

      <div className='flex space-y-5 flex-col'>
        <span className="p-float-label">
          <InputText id="in" value={name} onChange={(e) => setName(e.target.value)} />
          <label htmlFor="in">name</label>
        </span>
        <span className="p-float-label">
          <InputText id="in" value={nameEng} onChange={(e) => setNameEng(e.target.value)} />
          <label htmlFor="in">nameEng</label>
        </span>
        <span className="p-float-label">
          <InputText id="in" value={code} onChange={(e) => setCode(e.target.value)} />
          <label htmlFor="in">code</label>
        </span>
        <span className="p-float-label">
          <InputText id="in" value={desc1} onChange={(e) => setDesc1(e.target.value)} />
          <label htmlFor="in">desc1</label>
        </span>
        <span className="p-float-label">
          <InputText id="in" value={desc2} onChange={(e) => setDesc2(e.target.value)} />
          <label htmlFor="in">desc2</label>
        </span>
        <span className="p-float-label">
          <InputText id="in" value={fileID} onChange={(e) => setFileID(e.target.value)} />
          <label htmlFor="in">fileID</label>
        </span>
        <span className="p-float-label">
          <InputText id="in" value={updateType} onChange={(e) => setUpdateType(e.target.value)} />
          <label htmlFor="in">updateType</label>
        </span>
      </div>
    </div>
  )
}

(TestInteractivo as PageWithLayoutType).layout = MainLayout;
export default TestInteractivo

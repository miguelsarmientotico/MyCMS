import React, {useState, Fragment, Suspense} from 'react';
import useSWR from 'swr';
import adminLayout from '../../layouts/adminLayout';

const endpointsLevel = {
  init: 'https://services-mlpantapaccay.manualinteractivo.com/api/levels',
  others: 'https://services-mlpantapaccay.manualinteractivo.com/api/levelEspecific/',
  post: 'https://services-mlpantapaccay.manualinteractivo.com/api/createLevel'
};

const endpointsFile = {
  init: 'https://services-mlpantapaccay.manualinteractivo.com/api/files',
  others: 'https://services-mlpantapaccay.manualinteractivo.com/api/fileEspecific/',
  post: 'https://services-mlpantapaccay.manualinteractivo.com/api/createLevel'
};

interface Nivel{
  id: number|null;
  name: string;
  parent_id : number | null;
  functions: [
    ClickRight:()=>void, 
    DoubleClickRight?:()=>void, 
    ClickLeft?:()=>void
  ];
  levels: Nivel[];
}

interface Response{
  status: string;
  message: string;
  files: File[];
  data: Nivel[];
}

async function fetcher(url:string, idFile:string, type:"level"|"file"):Promise<Response>{
  const settings = {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
  };
  try{
    url = url + idFile;
    const levelsData = await fetch(url, settings);
    const respuesta= await levelsData.json();
    let files:File[] = respuesta.data[0].files;
    let levels:Nivel[] = [];
    if(type === "level"){
      levels = respuesta.data[0].levels
    }
    if(idFile === ""){
      levels = respuesta.data;
      files = [];
    }
    const response:Response = {
      status: respuesta.status,
      message: respuesta.message,
      files: files,
      data: levels,
    }
    console.log(response);
    return response;
  }
  catch(error){
    return {
      status: "errorr",
      message: "error",
      files: [],
      data: [],
    };
  }
}

interface Enlace{
  endpoint: string;
  id: string;
  type: "level"|"file";
};

function  AddFolder() {
  const [endpoint, setEndpoint] = useState(endpointsLevel.init);
  const [id, setId] = useState("");
  const [type, setType] = useState<"level"|"file">("level");
  const [enlace, setEnlace] = useState<Enlace>({
    endpoint: endpoint,
    id: id,
    type: type
  });

  const { data, error, mutate, isValidating } = useSWR(
    enlace.endpoint,
    (url)=>fetcher(url,enlace.id,enlace.type)
  );

  /**
   * issues: concatenacion de data
   */
  //const issues = data ? [].concat(...data.data) : [];
  const issues:Response|null = data ? data : null; 
  /**
   * isEmpty: 
   * si data existe y [0] existe y si su tamaño es 0 return true
   */
  const isEmpty = data?.data?.length === 0;
  /**
   * isRefreshing: 
   * isValidating === true y data:existe y data.length === size
   */
  const isRefreshing = isValidating && (typeof data !== 'undefined');

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <input
        className="w-96"
        value={endpoint}
        onChange={e => setEndpoint(e.target.value)}
        placeholder="endpoint"
      />
      <input
        className="w-96"
        value={id}
        onChange={e => setId(e.target.value)}
        placeholder="id"
      />
      <input
        className="w-96"
        value={type}
        onChange={e => setType("level")}
        placeholder="type"
      />
      <button
        className="bg-gray-200 border-2 border-black rounded-md"
        onClick={() => {
          setEnlace({
            endpoint: endpoint,
            id:id,
            type:type
          });
        }}
      >
        load issues
      </button>
      <p>
        <button 
          className="bg-gray-200 border-2 border-black rounded-md"
          disabled={isRefreshing} 
          onClick={() => mutate()}
        >
          {isRefreshing ? "refreshing..." : "refresh"}
        </button>
      </p>
      {isEmpty ? <p>Yay, no issues found.</p> : null}
      {issues?.data?.map(issue => {
        return (
          <p key={issue.id} style={{ margin: "6px 0" }}>
            - {issue.name}
          </p>
        );
      })}
    </div>
  );
}

AddFolder.layout = adminLayout;

export default AddFolder;

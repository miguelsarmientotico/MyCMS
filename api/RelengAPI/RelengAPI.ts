import type { Level } from 'types/fileManager'
import type { File } from 'types/fileManager'
import type { ImageLevel } from 'types/fileManager'
import type { Response } from 'types/fileManager'
import type { ResponseLevelImage } from 'types/fileManager'
import { getSession } from "next-auth/client"



export namespace RelengAPI{

  const authorization="";
  type Method = "GET"|"POST"|"PUT"|"DELETE";
  export async function fetchAPI(endpoint:string, method: Method):Promise<any>;
  export async function fetchAPI(endpoint:string, method: Method, query:FormData):Promise<any>;
  export async function fetchAPI(endpoint:string, method: Method, query?:FormData):Promise<any>{
    const requestHeaders:Headers = new Headers({
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    });
    if(authorization!==undefined){
      requestHeaders.append('Authorization', authorization);
    }
    const settings = {
      method: method,
      headers: requestHeaders,
      body: query?query:null
    }
    const res = await fetch(
      `${process.env.RELENG_API_HOST}${endpoint}`,
      settings
    )
    const json = await res.json();
    if (json.errors) {
      console.error(json.errors)
      throw new Error('Failed to fetch API')
    }
    return json.data;
  }
}



export async function GetToken() {
  let session: any = await getSession()
  console.log("session",session);
  return `${session.accessToken}`
}

export async function fetcher(url:string, idFile:string, type:"level"|"file", token:any):Promise<Response>{
  const settings = {
    method: "GET",
    headers: {
      Authorization: "Bearer "+token.accessToken,
    },
  };
  try{
    url = url + idFile;
    const levelsData = await fetch(url, settings);
    const respuesta= await levelsData.json();
    let files:File[] = respuesta.data[0].files;
    let levels:Level[] = [];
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
      levels: levels,
    }
    console.log(response);
    return response;
  }
  catch(error){
    console.log(error);
    return {
      status: "errorr",
      message: "error",
      files: [],
      levels: [],
    };
  }
}


export async function fetcher2(url:string, idFile:string, type:"level"|"file", token:any):Promise<ResponseLevelImage>{
  const settings = {
    method: "GET",
    headers: {
      Authorization: "Bearer "+token.accessToken,
    },
  };
  try{
    url = url + idFile;
    const levelsData = await fetch(url, settings);
    const respuesta= await levelsData.json();
    let images:ImageLevel[] = respuesta.data[0].images;
    let levels:Level[] = [];
    if(type === "level"){
      levels = respuesta.data[0].levels
    }
    if(idFile === ""){
      levels = respuesta.data;
      images = [];
    }
    const response:ResponseLevelImage = {
      status: respuesta.status,
      message: respuesta.message,
      images: images,
      levels: levels,
    }
    console.log(response);
    return response;
  }
  catch(error){
    console.log(error);
    return {
      status: "errorr",
      message: "error",
      images: [],
      levels: [],
    };
  }
}

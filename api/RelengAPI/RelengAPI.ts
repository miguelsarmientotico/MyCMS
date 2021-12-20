import type { Level } from 'types/fileManager'
import type { File } from 'types/fileManager'
import type { ImageLevel } from 'types/fileManager'
import type { Response } from 'types/fileManager'
import type { ResponseLevelImage } from 'types/fileManager'
import type { Category } from 'types/fileManager'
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


//export class CategoryService{
    //constructor(private http: HttpClient) {}
    //
    //add(){}
    //update(){}
    //remove(){}
    //autentication(userpass: UserPass): Observable<any> {
        //var _headers = new Headers();
        //
        //return this.http.post<any>(
          //`${environment.apiBase}` + 'Autenticacion', 
          //userpass, 
          //{observe: 'response'}
        //);
    //}
//}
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

export class ProcedureService {

  async getCategory(id:number) {
    const settings = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${await GetToken()}`,
      },
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}category/getEspecific/${id}`, settings)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async getAllCategories() {
    const settings = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${await GetToken()}`,
      },
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}category/getAll`, settings)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async createCategory(category:Category) {
    const settings = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${await GetToken()}`,
      },
      body: JSON.stringify(category),
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}category/create`, settings)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async updateCategory(id:number, category:Category) {
    const settings = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${await GetToken()}`,
      },
      body: JSON.stringify(category),
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}category/update/${id}`, settings)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async deleteCategory(id:number) {
    const settings = {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${await GetToken()}`,
      },
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}category/delete/${id}`, settings)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async getMapTypes() {

    const settings = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${await GetToken()}`,
      },
    };
    const categories = await fetch(`${process.env.RELENG_API_HOST}category/getAll`, settings)
    const response = await categories.json();
    return {
      props:{
        status: response.status,
        message: response.message,
        data: response.data?response.data:[]
      }
    };
  }
  async getMaps() {

    const settings = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${await GetToken()}`,
      },
    };
    const categories = await fetch(`${process.env.RELENG_API_HOST}category/getAll`, settings)
    const response = await categories.json();
    return {
      props:{
        status: response.status,
        message: response.message,
        data: response.data?response.data:[]
      }
    };
  }
  async getProcedures() {

    const settings = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${await GetToken()}`,
      },
    };
    const categories = await fetch(`${process.env.RELENG_API_HOST}category/getAll`, settings)
    const response = await categories.json();
    return {
      props:{
        status: response.status,
        message: response.message,
        data: response.data?response.data:[]
      }
    };
  }

  getProducts() {

    //return fetch('./products.json').then(res => res.json()).then(d => d.data);
  }

}


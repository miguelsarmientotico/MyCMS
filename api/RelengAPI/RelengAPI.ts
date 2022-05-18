import type { Level } from 'types/fileManager'
import type { File } from 'types/fileManager'
import type { ImageLevel } from 'types/fileManager'
import type { Response } from 'types/fileManager'
import type { ResponseLevelImage } from 'types/fileManager'
import type { Category } from 'types/fileManager'
import type { CategoryCreate } from 'types/fileManager'
import { getSession, signOut } from "next-auth/react"
import axios from 'axios';

export const LogOut = async () => {
  try {
    const logOut = await axios.post(process.env.apiURL + "/logout",{

    }, {
      headers: {
        accept: '*/*',
        'Authorization': "Bearer " + await GetToken()
      }
    });
    const resp = await logOut.data;
    console.log(resp);
    if (resp) {
      const res: any = await signOut({
        callbackUrl: `/login`,
        redirect:false
      });
    }
  } catch (err) {
    console.log(err);
  }
}


export class Releng{
  constructor () {}
  async GetToken() {
    let session: any = await getSession()
    console.log("session",session);
    return `${session.accessToken}`
  }
  async genericFetcher(url:string):Promise<any>{
    const token = await this.GetToken();
    const settings = {
      method: "GET",
      headers: {
        Authorization: "Bearer "+token,
      },
    };
    try{
      const levelsData = await fetch(url, settings);
      const respuesta= await levelsData.json();
      const response:any = {
        status: respuesta.status,
        message: respuesta.message,
        data: respuesta.data,
      }
      console.log(response);
      return response;
    }
    catch(error){
      console.log(error);
      return {
        status: "errorr",
        message: "error",
        data: [],
      };
    }
  }
}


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


export async function genericFetcher(url:string):Promise<any>{
  const token = await GetToken();
  const settings = {
    method: "GET",
    headers: {
      Authorization: "Bearer "+token,
    },
  };
  try{
    const levelsData = await fetch(url, settings);
    const respuesta= await levelsData.json();
    const response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data,
    }
    console.log(response);
    return response;
  }
  catch(error){
    console.log(error);
    return {
      status: "errorr",
      message: "error",
      data: [],
    };
  }
}
//function ConvertType (category:Category):CategoryCreate{
  //let newCategory:CategoryCreate = new CategoryCreate();


  //console.log("new Category",newCategory)
  //return newCategory;
//}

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
    console.log("responseuuuu",response);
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


export async function fetchericons(url:string):Promise<any>{
  const token = await GetToken();
  const settings = {
    method: "GET",
    headers: {
      Authorization: "Bearer "+token,
    },
  };
  try{
    console.log('se hiso un fetch')
    const levelsData = await fetch(url, settings);
    const respuesta= await levelsData.json();
    const response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    console.log(response);
    return response;
  }
  catch(error){
    console.log(error);
    return {
      status: "error",
      message: error,
      images: [],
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

  async createCategory(categorySend:Category) {
    const{name, code}: CategoryCreate = categorySend;
    const category: CategoryCreate ={
      name: name,
      code: code
    }
    //console.log("category", category);
    console.log("data",category);
    const settings = {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${await GetToken()}`,
      },
      body: JSON.stringify(category),
    };
    console.log("settings",settings)
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}category/create`, settings)
    console.log("fetcher",fetcher)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async updateCategory(categorySend:Category) {
    const{name, code}: CategoryCreate = categorySend;
    const category: CategoryCreate ={
      name: name,
      code: code
    }
    //console.log("category", category);
    console.log("data",category);
    const settings = {
      method: "PUT",
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${await GetToken()}`,
      },
      body: JSON.stringify(category),
    };
    console.log("settings",settings);
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}category/update/${categorySend.id}`, settings);
    console.log("fetcher",fetcher);
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async deleteCategory(categorySend:Category) {
    const settings = {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${await GetToken()}`,
      },
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}category/delete/${categorySend.id}`, settings)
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



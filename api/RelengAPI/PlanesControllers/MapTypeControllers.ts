import {Releng} from "api/RelengAPI/RelengAPI";
import type { MapType, MapTypeCreate } from 'types/ProcedureTypes'


export class MapTypeControllers {

  releng = new Releng();

  async getMapType(id:number) {
    const settings = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}map-types/getEspecific/${id}`, settings)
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
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}map-types/getAll`, settings)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async createMapType(mapTypeSend:MapType) {
    const{title}: MapTypeCreate = mapTypeSend;
    const mapType: MapTypeCreate ={
      title: title,
    }
    //console.log("mapType", mapType);
    console.log("data",mapType);
    const settings = {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
      body: JSON.stringify(mapType),
    };
    console.log("settings",settings)
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}map-types/create`, settings)
    console.log("fetcher",fetcher)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async updateMapType(mapTypeSend:MapType) {
    const{title}: MapTypeCreate = mapTypeSend;
    const mapType: MapTypeCreate ={
      title: title,
    }
    //console.log("mapType", mapType);
    console.log("data",mapType);
    const settings = {
      method: "PUT",
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
      body: JSON.stringify(mapType),
    };
    console.log("settings",settings);
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}map-types/update/${mapTypeSend.id}`, settings);
    console.log("fetcher",fetcher);
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async deleteMapType(mapTypeSend:MapType) {
    const settings = {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}map-types/delete/${mapTypeSend.id}`, settings)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

}

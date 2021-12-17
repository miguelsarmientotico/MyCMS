import {Releng} from "api/RelengAPI/RelengAPI";
import type { Map, MapCreate } from 'types/ProcedureTypes'


export class MapControllers {

  releng = new Releng();

  async getMap(id:number) {
    const settings = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}maps/getEspecific/${id}`, settings)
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
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}maps/getAll`, settings)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async createMap(mapSend:Map) {
    const{code, title, tag, description, order,file,type_data, procedure_id, type_id, parent_id}: MapCreate = mapSend;
    const map: MapCreate ={
      code: code,
      title: title,
      tag: tag,
      description: description,
      order: order,
      file: file,
      type_data: type_data,
      procedure_id: procedure_id,
      type_id: type_id,
      parent_id: parent_id,
    }
    //console.log("map", map);
    console.log("data",map);
    const settings = {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
      body: JSON.stringify(map),
    };
    console.log("settings",settings)
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}maps/create`, settings)
    console.log("fetcher",fetcher)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async updateMap(mapSend:Map) {
    const{code, title, tag, description, order,file,type_data, procedure_id, type_id, parent_id}: MapCreate = mapSend;
    const map: MapCreate ={
      code: code,
      title: title,
      tag: tag,
      description: description,
      order: order,
      file: file,
      type_data: type_data,
      procedure_id: procedure_id,
      type_id: type_id,
      parent_id: parent_id,
    }
    //console.log("map", map);
    console.log("data",map);
    const settings = {
      method: "PUT",
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
      body: JSON.stringify(map),
    };
    console.log("settings",settings);
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}maps/update/${mapSend.id}`, settings);
    console.log("fetcher",fetcher);
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async deleteMap(mapSend:Map) {
    const settings = {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}maps/delete/${mapSend.id}`, settings)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

}

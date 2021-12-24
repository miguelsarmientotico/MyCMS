import {Releng} from "api/RelengAPI/RelengAPI";
import type { Shape, ShapeCreate } from 'types/ProcedureTypes'


export class ShapeControllers {

  releng = new Releng();

  async getShape(id:number) {
    const settings = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}shapes/getEspecific/${id}`, settings)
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
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}shapes/getAll`, settings)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async createShape(shapeSend:Shape) {
    //const {name}: ShapeCreate = shapeSend;
    const shape: ShapeCreate = {
      item_shape: shapeSend.item_shape!,
      name: shapeSend.name!,
      category_id: shapeSend.category_id!,
      instrument_shape: shapeSend.instrument_shape!,
      tag: shapeSend.tag!,
      description: shapeSend.description!,
      cause_shape: shapeSend.cause_shape!,
      solution_shape: shapeSend.solution_shape!,
      information_shape: shapeSend.information_shape!,
      map_id: 1,
      actions: [],
    }
    //console.log("shape", shape);
    console.log("data",shape);
    const settings = {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
      body: JSON.stringify(shape),
    };
    console.log("settings",settings)
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}shape/create`, settings)
    console.log("fetcher",fetcher)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async updateShape(shapeSend:Shape) {
    //const{name, code}: ShapeCreate = shapeSend;
    const shape: ShapeCreate ={
      item_shape: shapeSend.item_shape!,
      name: shapeSend.name!,
      category_id: shapeSend.category_id!,
      instrument_shape: shapeSend.instrument_shape!,
      tag: shapeSend.tag!,
      description: shapeSend.description!,
      cause_shape: shapeSend.cause_shape!,
      solution_shape: shapeSend.solution_shape!,
      information_shape: shapeSend.information_shape!,
      map_id: 1,
      actions: [],
    }
    //console.log("shape", shape);
    console.log("data",shape);
    const settings = {
      method: "PUT",
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
      body: JSON.stringify(shape),
    };
    console.log("settings",settings);
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}shape/update/${shapeSend.id}`, settings);
    console.log("fetcher",fetcher);
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async deleteShape(shapeSend:Shape) {
    const settings = {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}shape/delete/${shapeSend.id}`, settings)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

}

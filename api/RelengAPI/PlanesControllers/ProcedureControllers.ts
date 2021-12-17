import {Releng} from "api/RelengAPI/RelengAPI";
import type { Procedure, ProcedureCreate } from 'types/ProcedureTypes'


export class ProcedureControllers {

  releng = new Releng();

  async getProcedure(id:number) {
    const settings = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}procedures/getEspecific/${id}`, settings)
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
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}procedures/getAll`, settings)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async createProcedure(procedureSend:Procedure) {
    const{name, code, file_id}: ProcedureCreate = procedureSend;
    const procedure: ProcedureCreate ={
      name: name,
      code: code,
      file_id: file_id,
    }
    //console.log("procedure", procedure);
    console.log("data",procedure);
    const settings = {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
      body: JSON.stringify(procedure),
    };
    console.log("settings",settings)
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}procedures/create`, settings)
    console.log("fetcher",fetcher)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async updateProcedure(procedureSend:Procedure) {
    const{name, code, file_id}: ProcedureCreate = procedureSend;
    const procedure: ProcedureCreate ={
      name: name,
      code: code,
      file_id: file_id,
    }
    //console.log("procedure", procedure);
    console.log("data",procedure);
    const settings = {
      method: "PUT",
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
      body: JSON.stringify(procedure),
    };
    console.log("settings",settings);
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}procedures/update/${procedureSend.id}`, settings);
    console.log("fetcher",fetcher);
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async deleteProcedure(procedureSend:Procedure) {
    const settings = {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}procedures/delete/${procedureSend.id}`, settings)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

}

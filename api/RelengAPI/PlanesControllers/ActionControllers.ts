import {Releng} from "api/RelengAPI/RelengAPI";
import type { Action, ActionCreate } from 'types/ProcedureTypes'


export class ActionControllers {

  releng = new Releng();

  async getAction(id:number) {
    const settings = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}actions/getEspecific/${id}`, settings)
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
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}action/getAll`, settings)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async createAction(actionSend:Action) {
    const{title, description, type_action, content}: ActionCreate = actionSend;
    const action: ActionCreate ={
      title: title,
      description: description,
      type_action: type_action,
      content: ""
    }
    //console.log("action", action);
    console.log("data",action);
    const settings = {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
      body: JSON.stringify(action),
    };
    console.log("settings",settings)
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}action/create`, settings)
    console.log("fetcher",fetcher)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async updateAction(actionSend:Action) {
    const{title, description, type_action, content}: ActionCreate = actionSend;
    const action: ActionCreate ={
      title: title,
      description: description,
      type_action: type_action,
      content: ""
    }

    //console.log("action", action);
    console.log("data",action);
    const settings = {
      method: "PUT",
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
      body: JSON.stringify(action),
    };
    console.log("settings",settings);
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}action/update/${actionSend.id}`, settings);
    console.log("fetcher",fetcher);
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

  async deleteAction(actionSend:Action) {
    const settings = {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
    };
    const fetcher = await fetch(`${process.env.RELENG_API_HOST}action/delete/${actionSend.id}`, settings)
    const respuesta = await fetcher.json();
    let response:any = {
      status: respuesta.status,
      message: respuesta.message,
      data: respuesta.data
    }
    return response;
  }

}

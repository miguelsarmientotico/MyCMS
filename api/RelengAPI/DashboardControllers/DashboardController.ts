import {Releng} from 'api/RelengAPI/RelengAPI';
export class DashboardService {
  releng:Releng = new Releng();

  constructor(){
    console.log("creacion de dash");
  }

  async fetcher(request:any, settings:any):Promise<any>; 
  async fetcher(request:any, settings:any, headers:any):Promise<any>; 
  async fetcher(request:any, settings:any, headers?:any):Promise<any>
  {
    settings = {
      ...settings,
      headers: {
        ...headers!,
        Authorization: `Bearer ${await this.releng.GetToken()}`,
      },
    };
    const response = await fetch(request, settings)
    return response;
  }

  async getFetcher(request:any):Promise<any>;
  async getFetcher(request:any, settings:any):Promise<any>;
  async getFetcher(request:any, settings?:any):Promise<any>{
    const response = await this.fetcher(
      request, 
      {
        ...settings!,
        method: "GET"
      }
    ); 
    return response;
  }

  async postFetcher(request:any, settings:any):Promise<any>
  async postFetcher(request:any, settings:any, headers?:any):Promise<any>{
    const response = await this.fetcher(
      request, 
      {
        ...settings!,
        method: "POST"
      },
      headers!
    ); 
    return response;
  }

  async getFirstLevel() {
    console.log("enlace",`${process.env.RELENG_API_HOST}levelOneLevel?slug=6`);
    const fetcher:any = await this.getFetcher(`${process.env.RELENG_API_HOST}levelOneLevel?slug=6`)
    console.log("fetcher", fetcher);
    const response:any = await fetcher.json();
    console.log("response",response);
    return response;
  }

  async getEspecificArea(id:number) {
    const fetcher = await this.getFetcher(`${process.env.RELENG_API_HOST}dashboard?area=${id}`)
    const response = await fetcher.json();
    return response;
  }

  async getAllAreas() {
    const firstLevel = await this.getFirstLevel();
    console.log("first level",firstLevel);
    let levels = await firstLevel.data[0].levels;
    levels = [
      firstLevel.data[0],
      ...levels
    ];
    console.log("levels", levels);
    let areas:any[] = [];
    await Promise.all(levels.map(async(level:any)=>{
      let area = await this.getEspecificArea(level.id);
      area.data.id = level.id;
      area.data.name = level.name;
      //console.log('area fasd', area);
      return area;
    }))
    .then((value:any)=>{
      areas=[...value];
    });
    return areas;
    //console.log("areas333", areas);
    //return areas;
  }

}

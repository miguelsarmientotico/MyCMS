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


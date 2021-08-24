interface UserToken{
  status: string;
  token?: string;
  message?: string;
};
class SaveToken{
  get token():UserToken|null {
    const responseLocalStorage:string|null = window.localStorage.getItem('loginAdminToken');
    if (typeof responseLocalStorage === 'string'){
      const res:UserToken = JSON.parse(responseLocalStorage);
      return res;
    }
    return null;
  }
  set token(token: UserToken|null){
    if(typeof token !== "undefined"){
      localStorage.setItem( 'loginAdminToken', JSON.stringify(token));
    }
  }
}

export {SaveToken};
export type {UserToken};

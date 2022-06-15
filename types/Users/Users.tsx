export interface User  {
    id: number,
    name: string,
    surname: string,
    phone: string,
    email: string | any,
    roles: Role[],
    role_to_string: string;
    sso_to_string: string;
    sso: EnumTypeSSO
};

export interface Role {
    id: number,
    name: string,
}

export interface UserStore {
    name: string,
    surname: string,
    phone: string,
    email: string,
    roles: string[],
}

export enum EnumTypeSSO {
    EMAIL = 0,
    AZURE = 1
}
import { Role } from "./Role";
export type User = {
    id?: number,
    name?: string,
    surname?: string,
    phone?: string,
    email?: string | any,
    roles?: Role[]
};

export const nombre_completo = (user: User) => {
    return user.name + " " + user.surname;
}

export const rolesToString = (user: User) => {
    let rolesToString = "";
    user.roles?.forEach(rol => {
        rolesToString += rol.name + " "
    })
    return rolesToString;
}
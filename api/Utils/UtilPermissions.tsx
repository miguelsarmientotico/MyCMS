export enum EnumPermission {
    USERS_CREATE = "users.create",
    USERS_EDIT = "users.edit",
    USERS_DELETE = 'users.destroy',
    USERS_SHOW = "users.show",
}



export const hasPermission = (permissions: string[] | undefined, permission: string) => {
    if (permissions == undefined) {
        return false;
    }
    return permissions.some(item => item == permission);
}
export enum EnumPermission {
    USERS_CREATE = "users.create",
    USERS_EDIT = "users.edit",
    USERS_DELETE = 'users.destroy',
    USERS_SHOW = "users.show",
}
export enum EnumRoleSession {
    ADMIN = 'admin',
    USER = 'user'
}

export const hasPermission = (permissions: string[] | undefined, permission: string) => {
    if (permissions == undefined) {
        return false;
    }
    return permissions.some(item => item == permission);
}

export const hasPermissionRole = (pathname: string, role: EnumRoleSession | any): boolean => {

    switch (role) {
        case EnumRoleSession.ADMIN:
            return true;
        case EnumRoleSession.USER:
            if (isPathDashboardDocuments(pathname) || isPathDashboardEvaluaciones(pathname)) {
                return false;
            }
            return true;
        default:
            return false;
    }
}
const isPathDashboardDocuments = (pathname: string)=>{
    return pathname.startsWith("/admin" )
}
const isPathDashboardEvaluaciones = (pathname: string)=>{
    return pathname.startsWith("/evaluacion/admin" )
}



export const redirectError403 = () => {
    return {
        redirect: {
            destination: `/errors/error403`,
            permanent: false,
        },
    }
}



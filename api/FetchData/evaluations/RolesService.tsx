import evaluations from "../AxiosInstance";


export const getUsersRoles = async (token: any) => {
    return evaluations.get(`/roles/getAll`, {
        headers: {  
            'Authorization': `Bearer ${token}`,
        }
    });
}


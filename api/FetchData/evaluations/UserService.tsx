import evaluations from "../AxiosInstance";


export const getUsersAll = async (token: any) => {
    const TYPE_USER_EVALUACIONES = 2;
    return evaluations.get(`/user/getAll?type=${TYPE_USER_EVALUACIONES}`, {
        headers: {  
            'Authorization': `Bearer ${token}`,
        }
    });
}

export const deleteUsersById = async (id: any, token: any) => {
    return evaluations.delete(`/user/delete/${id}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}

export const createUser = async (user: any, token: any) => {
    return evaluations.post(`/registrar`, user,
        {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                accept: 'application/json',
            }
        });
}

export const editUser = async (id: any, user: any, token: any) => {
    return evaluations.put(`/updateUser/${id}`, user,
        {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                accept: 'application/json',
            },
        }
    );
}

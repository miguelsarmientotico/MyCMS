import { buildQueyPagination } from "api/Utils/UtilPagination";
import { tableRows } from "types/Constantes";
import evaluations from "./AxiosInstance";


export const getResultExamsPaginate = async (token: any, pagination = { page: 0, rows: tableRows, search: "" }) => {
    const query = buildQueyPagination(pagination);
    return evaluations.get(`/examResult/getAll?${query}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    }).then((response: any) => {
        const payload = response.data.data;
        let results:any[] = payload.data;
        let total = payload.total;
        setNameSurname(results);
        return {
            data: results,
            total
        };
    });
}

const setNameSurname = (results: any[]) => {
    results?.forEach((result: any) => {
        result.usuario_to_string = nameComplete(result.user)
    });
};
const nameComplete = (usuario:any) => {
    let name = '';
    if(usuario.name){
        name+=usuario.name +' ';
    } 
    if(usuario.surname){
        name+=usuario.surname;
    }
    return name;
}



export const getResultExamById = async (id:any, token: any) => {
    return evaluations.get(`/examResult/getDetailsResult/${id}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}
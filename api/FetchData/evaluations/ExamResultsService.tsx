import evaluations from "./AxiosInstance";


export const getResultExams = async (token: any) => {
    return evaluations.get("/examResult/getAll", {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    }).then((response: any) => {
        let results = response.data.data;
        setNameSurname(results);
        return response;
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
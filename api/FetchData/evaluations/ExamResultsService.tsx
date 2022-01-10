import evaluations from "../AxiosInstance";


export const getResultExams = async (token: any) => {
    return evaluations.get("/examResult/getAll", {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}

export const getResultExamById = async (id:any, token: any) => {
    return evaluations.get(`/examResult/getDetailsResult/${id}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}
import evaluations from "../AxiosInstance";


export const getResultExams = async (token: any) => {
    return evaluations.get("/examResult/getAll", {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}
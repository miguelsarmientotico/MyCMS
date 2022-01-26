import evaluations from "../AxiosInstance";

export const getTypeExamAll = async (token: any) => {
    return evaluations.get("/typeExam/getAll", {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}






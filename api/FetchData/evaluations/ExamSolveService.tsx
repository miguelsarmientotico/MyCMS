import evaluations from "./AxiosInstance";

export const saveQuestionExamRpta = async (questionRpta: any, token: any) => {
    return evaluations.post("/examResult/save", questionRpta, {
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            accept: 'application/json',
        }
    });
}

export const getExamQuestions = async (id: any, token: any) => {
    return evaluations.get(`/exam/getQuestions/${id}`, {
        headers: {
            'Authorization': "Bearer " + token
        }
    });
}
import evaluations from "../AxiosInstance";

export const createExam = async (exam: any, token: any) => {
    return evaluations.post(`/exam/create`, exam,
        {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                accept: 'application/json',
            }
        });
}

export const getExamsAll = async (token: any) => {
    return evaluations.get('/exam/getAll', {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}
export const changeStateExamById = async (id: any, state: any, token: any) => {
    return evaluations.put(`/exam/updateState/${id}`,
        {
            state: state
        },
        {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                accept: 'application/json',
            },
        }
    );
}

export const deleteExamById = async (id: any, token: any) => {
    return evaluations.delete(`/exam/deleteExam/${id}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}
export const getExamById = async (id: any, token: any) => {
    return evaluations.get(`/exam/getEspecific/${id}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}

export const getAreaQuestionById = async (id: any, token: any) => {
    return evaluations.get(`/exam/GetQuantityQuestionFile/${id}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}

export const getGeneralQuestions = async (token: any) => {
    return evaluations.get(`/lastLevel`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}

export const getLevelsExam = async (token: any) => {
    return evaluations.get(`/lastLevel`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}

export const editExam = async (id: any, exam: any, token: any) => {
    return evaluations.put(`/exam/updateExam/${id}`, exam,
        {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                accept: 'application/json',
            },
        }
    );
}

export const getExamsByUserId = async (id: any, token: any) => {
    return evaluations.get(`/exam/ExamUser/${id}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}



import { buildQueyPagination } from "api/Utils/UtilPagination";
import { tableRows } from "types/Constantes";
import evaluations from "./AxiosInstance";
import { begindDateExamLocal, endDateExamLocal } from "./UtilDate";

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

export const getExamsAllPaginate = async (token: any, pagination = { page: 0, rows: tableRows, search: "" }) => {
    const query = buildQueyPagination(pagination);
    return evaluations.get(`/exam/getAll?${query}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    }).then((response: any) => {
        const payload = response.data.data;
        const data: any[] = payload.data;
        const total = payload.total;
        return {
            data, total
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

export const getExamsByUserId = async (id: any, token: any, idArea: any = null,) => {
    let url = `/exam/ExamUser/${id}`
    if (idArea) {
        url += `?idArea=${idArea}`;
    }
    return evaluations.get(url, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}
export const getExamsByUserIdPendientes = async (id: any, token: any, idArea: any = null,) => {
    return getExamsByUserId(id, token, idArea).then(res => {
        const payload = res.data;
        let data = filtrarExamenesPendientes(payload.data);
        return data;
    });
}

export const getExamsByUserIdPaginate = async (id: any, token: any, idArea: any = null,) => {
    return getExamsByUserId(id, token, idArea).then(res => {
        const payload = res.data;
        let data = addAtributteCustomStatusExam(payload.data);
        return data;
    });
}

const esExamenPasado = (examItem: any) => {
    let end_date_local = endDateExamLocal(examItem)
    return (Date.now() > Date.parse(end_date_local));
}
const filtrarExamenesPendientes = (data: any[]) => {
    data = data.filter(item => !esExamenPasado(item))
    return data;
}

export enum EnumExamDateStatus {
    PASADO = 1,
    PRESENTE = 2,
    FUTURO = 3
}


const addAtributteCustomStatusExam = (data: any[]) => {
    data = data.map(item => {
        if (esExamenPasado(item)) {
            return {
                ...item,
                customStatusExam: EnumExamDateStatus.PASADO
            };
        }
        else if (fechaValidaParaResolverExamen(item)) {
            return {
                ...item,
                customStatusExam: EnumExamDateStatus.PRESENTE
            };
        }
        else {
            return {
                ...item,
                customStatusExam: EnumExamDateStatus.FUTURO
            }
        }
    })
    return data;
}

const fechaValidaParaResolverExamen = (examItem: any) => {
    let begind_date_local = begindDateExamLocal(examItem);
    let end_date_local = endDateExamLocal(examItem);
    return Date.now() > Date.parse(begind_date_local) && Date.now() < Date.parse(end_date_local);
}

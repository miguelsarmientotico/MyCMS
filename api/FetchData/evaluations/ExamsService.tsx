import { buildQueyPagination } from "api/Utils/UtilPagination";
import { TYPE_RESOLVER_AHORA } from "components/evaluations/user/examenes/tableExamUser";
import { TYPE_EXAMENES_CON_RESULTADO } from "components/evaluations/user/resultados/tableResultExam";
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

export const getExamsByUserIdPaginate = async (id: any, token: any, idArea: any = null, pagination = { page: 0, rows: tableRows, search: "", time: TYPE_RESOLVER_AHORA }) => {

    let query = buildQueyPagination(pagination);
    query += `&time=${pagination.time}`;
    if (idArea) {
        query += `&idArea=${idArea}`;
    }
    return evaluations.get(`/exam/ExamUser/${id}?${query}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    }).then(res => {
        const payload = res.data.data;
        let data = addAtributteCustomStatusExam(payload.data);
        let total = payload.total;

        return {
            data, total
        };
    });
}


export const getExamsResultByUserIdPaginate = async (id: any, token: any, pagination = { page: 0, rows: tableRows, search: "", time:TYPE_EXAMENES_CON_RESULTADO }) => {
    let query = buildQueyPagination(pagination);
    query+=`&time=${pagination.time}`;
    return evaluations.get(`/exam/ExamUser/${id}?${query}`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    }).then(res => {
        const payload = res.data.data;
        let data = addAttributeStatusResult(payload.data);
        setAttributeCorrectIncorrectScore(data);
        let total = payload.total;
        return {
            data, total
        };
    });
}

export const getAreasExam = (token: any) => {
    return evaluations.get(`/lastLevel`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    }).then((response) => {
        return response.data.data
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
    PASADO_RESUELTO = 1,
    PASADO_SIN_REVOLVER = 2,
    PRESENTE = 3,
    FUTURO = 4
}

export enum EnumExamResultStatus {
    RESUELTO = 1,
    NO_RESUELTO = 2,
    PENDIENTE = 3,
}


const addAtributteCustomStatusExam = (data: any[]) => {
    data = data.map(item => {
        if (esExamenPasado(item)) {
            if (tieneResultados(item))
                return {
                    ...item,
                    customStatusExam: EnumExamDateStatus.PASADO_RESUELTO
                };
            else {
                return {
                    ...item,
                    customStatusExam: EnumExamDateStatus.PASADO_SIN_REVOLVER
                };
            }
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

const addAttributeStatusResult = (data: any[]) => {
    let dataResult = data.map(item => {
        if (esExamenPasado(item)) {
            if (tieneResultados(item))
                return {
                    ...item,
                    customStatusResult: EnumExamResultStatus.RESUELTO
                };
            else {
                return {
                    ...item,
                    customStatusResult: EnumExamResultStatus.NO_RESUELTO
                };
            }
        }
        else {
            return {
                ...item,
                customStatusResult: EnumExamResultStatus.PENDIENTE
            }
        }

    });
    return dataResult;
}

const setAttributeCorrectIncorrectScore = (data: any[]) => {
    data.forEach(examResult => {
        switch (examResult.customStatusResult) {
            case EnumExamResultStatus.RESUELTO:
                let result = examResult?.results[0];
                examResult.correct_to_string = result.correct;
                examResult.incorrect_to_string = result.incorrect;
                examResult.score_to_string = result.score;
                break;

            case EnumExamResultStatus.PENDIENTE:
                examResult.correct_to_string = "TDF";
                examResult.incorrect_to_string = "TDF";
                examResult.score_to_string = "TDF";
                break;
            default:
                examResult.correct_to_string = "-";
                examResult.incorrect_to_string = "-";
                examResult.score_to_string = "-";
        }
    });
}

const fechaValidaParaResolverExamen = (examItem: any) => {
    let begind_date_local = begindDateExamLocal(examItem);
    let end_date_local = endDateExamLocal(examItem);
    return Date.now() > Date.parse(begind_date_local) && Date.now() < Date.parse(end_date_local);
}

const tieneResultados = (examItem: any) => {
    return examItem?.results?.length > 0
}

import evaluations from "./AxiosInstance";
import { begindDateExamLocal, endDateExamLocal } from "./UtilDate";

export const getAreasExam = (token: any) => {
    return evaluations.get(`/lastLevel`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    }).then((response) => {
        return response.data.data
    });
}

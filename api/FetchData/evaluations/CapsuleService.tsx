import evaluations from "../AxiosInstance";


export const getCapsulesAll = async (token: any) => {
    return evaluations.get("/capsule/getAll", {
        headers: {
            'Authorization': `Bearer ${token}`,
        }
    });
}
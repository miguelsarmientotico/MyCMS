import { errorValidations } from "pages/api/servicios/validationsError";

export const error400 = (response: any) => {
    let errors = errorValidations(response.data);
    let message = (<>{errors.map((item: any) => (<>{item}<br></br></>))}
    </>);
    return message;
}
export const error409 = (response: any) => {
    let message = response.data.message;
    return message
}
export const error501 = (response: any) => {
    let message = response.data.message;
    return message
}
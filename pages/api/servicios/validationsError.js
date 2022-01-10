export const errorValidations = (data) => {
    let errorValidations = [];
    for (const [key, value] of Object.entries(data)) {
        let mensaje = key + ": " + value;
        errorValidations.push(mensaje)
    }
    return errorValidations;
}
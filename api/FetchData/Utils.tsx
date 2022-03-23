export const formToFormData = (formulario: any) => {
    let fullData = new FormData();
    for (let key in formulario) {
        fullData.append(key, formulario[key] ? formulario[key] : "")
    }
    return fullData;
}
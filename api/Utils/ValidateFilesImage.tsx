
export const isFormatImageFiles = (files: File[]) => {
  return isValid(files);
}

const isValid = (files: File[]) => {
  let valid = true;
  let errorsMessage: string[] = [];
  files.forEach(element => {
    let { isValid, messageError } = isFormatValid(element);
    if (isValid == false) {
      valid = false;
      errorsMessage.push(messageError);
    }
  });

  return {
    isValid: valid,
    errorsMessage: errorsMessage
  };
}

const isFormatValid = (file: File) => {
  let isValid = true;
  let messageError = "";

  const ext = file.type.split("/")
  let formatAccept = ["image"];

  if (!formatAccept.includes(ext[0]) && !formatAccept.includes(ext[1])) {
    isValid = false;
    messageError = `${file.name}, No es un tipo de archivo valido. \n `;
  }
  return { isValid, messageError };
}
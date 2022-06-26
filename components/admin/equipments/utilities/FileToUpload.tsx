import { CANCEL_UPLOADING, ERROR_UPLOADING } from "types/Constantes";

export default class FileToUpload {
  static chunkSize = 1000000;
  uploadUrl: string;
  readonly request: XMLHttpRequest;
  readonly file: File;
  currentChunkStartByte: number;
  currentChunkFinalByte: number;
  token: string;
  id: string;
  parameter: string;
  public canceled: boolean;

  constructor(file: File, id: string, token: string, parameter: string, path: any) {
    this.request = new XMLHttpRequest();
    this.request.overrideMimeType('application/octet-stream');

    this.file = file;
    this.currentChunkStartByte = 0;
    this.currentChunkFinalByte = FileToUpload.chunkSize > this.file.size ? this.file.size : FileToUpload.chunkSize;
    this.token = "Bearer " + token;
    this.id = id;
    this.parameter = parameter;
    this.uploadUrl = process.env.apiURL + path;
    this.canceled = false;
  }

  uploadFile(setProgress: any, toast: any, setViewProgress: any) {
    this.request.open('POST', `${this.uploadUrl}/${this.id}`, true);
    this.request.setRequestHeader('Accept', 'application/json');
    this.request.setRequestHeader('Authorization', this.token);


    let chunk: Blob = this.file.slice(this.currentChunkStartByte, this.currentChunkFinalByte);
    this.request.setRequestHeader('Content-Range', `bytes ${this.currentChunkStartByte}-${this.currentChunkFinalByte}/${this.file.size}`);

    this.request.onload = () => {
      const remainingBytes = this.file.size - this.currentChunkFinalByte;

      if (this.currentChunkFinalByte === this.file.size) {
        toast.current.show({ severity: 'success', summary: 'Operación Completada', detail: 'Se Actualizo Correctamente', life: 3000 });
        setViewProgress(false);
        return;
      } else if (remainingBytes < FileToUpload.chunkSize) {
        this.currentChunkStartByte = this.currentChunkFinalByte;
        this.currentChunkFinalByte = this.currentChunkStartByte + remainingBytes;
      }
      else {
        this.currentChunkStartByte = this.currentChunkFinalByte;
        this.currentChunkFinalByte = this.currentChunkStartByte + FileToUpload.chunkSize;
      }
      let status = ((this.currentChunkFinalByte / this.file.size) * 100).toFixed(2);
      setProgress(status)

      this.uploadFile(setProgress, toast, setViewProgress);
    }

    const formData = new FormData();
    formData.append(this.parameter, chunk, this.file.name);
    this.request.send(formData);
  }

  async uploadFileWithProgress(setProgress: any, fields: any[], setStatus: any) {

    this.request.open('POST', `${this.uploadUrl}`, true);
    this.request.setRequestHeader('Accept', 'application/json');
    this.request.setRequestHeader('Authorization', this.token);

    let chunk: Blob = this.file.slice(this.currentChunkStartByte, this.currentChunkFinalByte);
    this.request.setRequestHeader('Content-Range', `bytes ${this.currentChunkStartByte}-${this.currentChunkFinalByte}/${this.file.size}`);

    const formData = new FormData();
    for (let field of fields) {
      formData.append(field.parameter, field.value);
    }
    formData.append(this.parameter, chunk, this.file.name);

    this.request.send(formData);

    this.request.onload = () => {
      if (this.request.status === 200 || this.request.status == 0) {
        const remainingBytes = this.file.size - this.currentChunkFinalByte;

        if (this.currentChunkFinalByte === this.file.size) {
          return;
        } else if (remainingBytes < FileToUpload.chunkSize) {
          this.currentChunkStartByte = this.currentChunkFinalByte;
          this.currentChunkFinalByte = this.currentChunkStartByte + remainingBytes;
        }
        else {
          this.currentChunkStartByte = this.currentChunkFinalByte;
          this.currentChunkFinalByte = this.currentChunkStartByte + FileToUpload.chunkSize;
        }
        let status = ((this.currentChunkFinalByte / this.file.size) * 100).toFixed(2);
        setProgress(status)
        this.uploadFileWithProgress(setProgress, fields, setStatus);
      } else {
        console.log("cancelado")
      }
    }
    this.request.onerror = () => {
      console.log("erro")
      setStatus({ status: 3 })
      setProgress(0);
    }
  }


}
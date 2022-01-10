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
  functionUpdate: any;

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
  }

  uploadFile() {
    this.request.open('POST', `${this.uploadUrl}/${this.id}`, true);
    this.request.setRequestHeader('Accept', 'application/json');
    this.request.setRequestHeader('Authorization', this.token);


    let chunk: Blob = this.file.slice(this.currentChunkStartByte, this.currentChunkFinalByte);
    this.request.setRequestHeader('Content-Range', `bytes ${this.currentChunkStartByte}-${this.currentChunkFinalByte}/${this.file.size}`);

    this.request.onload = () => {
      const remainingBytes = this.file.size - this.currentChunkFinalByte;

      if (this.currentChunkFinalByte === this.file.size) {
        alert('Se ha completado la subida del Video');
        return;
      } else if (remainingBytes < FileToUpload.chunkSize) {
        this.currentChunkStartByte = this.currentChunkFinalByte;
        this.currentChunkFinalByte = this.currentChunkStartByte + remainingBytes;
      }
      else {
        this.currentChunkStartByte = this.currentChunkFinalByte;
        this.currentChunkFinalByte = this.currentChunkStartByte + FileToUpload.chunkSize;
      }

      this.uploadFile();
    }

    const formData = new FormData();
    formData.append(this.parameter, chunk, this.file.name);
    this.request.send(formData);
  }
}
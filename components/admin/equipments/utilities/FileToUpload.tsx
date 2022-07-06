
export default class FileToUpload {
  static chunkSize = 3000000; // 3mb
  uploadUrl: string;
  readonly request: XMLHttpRequest;
  readonly file: File;
  currentChunkStartByte: number;
  currentChunkFinalByte: number;
  token: string;
  parameter: string;
  functionUpdate: any;
  status = false;

  constructor(file: File, token: string, parameter: string, path: any) {
    this.request = new XMLHttpRequest();
    this.request.overrideMimeType('application/octet-stream');
    this.file = file;
    this.currentChunkStartByte = 0;
    this.currentChunkFinalByte = FileToUpload.chunkSize > this.file.size ? this.file.size : FileToUpload.chunkSize;
    this.token = "Bearer " + token;
    this.parameter = parameter;
    this.uploadUrl = process.env.apiURL + path;
  }

  cancelUpload() {
    console.log("Cancelar Subida");
    this.status = false;
  }
  getStatus() {
    return this.status;
  }

  uploadFile(setProgress: any, uploadCompleteSuccess: any, uploadCompleteFiled: any) {
    this.status = true;
    this.handleUploadFile(setProgress, uploadCompleteSuccess, uploadCompleteFiled);
  }
  handleUploadFile(setProgress: any, uploadCompleteSuccess: any, uploadCompleteFiled: any) {
    if (this.status) {
      this.request.open('POST', `${this.uploadUrl}`, true);
      this.request.setRequestHeader('Accept', 'application/json');
      this.request.setRequestHeader('Authorization', this.token);


      let chunk: Blob = this.file.slice(this.currentChunkStartByte, this.currentChunkFinalByte);
      this.request.setRequestHeader('Content-Range', `bytes ${this.currentChunkStartByte}-${this.currentChunkFinalByte}/${this.file.size}`);

      this.request.onload = () => {
        if (this.status) {
          const remainingBytes = this.file.size - this.currentChunkFinalByte;
          if (this.currentChunkFinalByte === this.file.size) {
            if (this.request.status == 200) {
              
              uploadCompleteSuccess(JSON.parse(this.request.response));
            } else {
              uploadCompleteFiled();
            }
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

          this.handleUploadFile(setProgress, uploadCompleteSuccess, uploadCompleteFiled);
        }
      }

      const formData = new FormData();
      formData.append(this.parameter, chunk, this.file.name);
      this.request.send(formData);
    }

  }
}
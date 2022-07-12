import Resumable from "resumablejs";



export interface ConfiguractionUpload {
    parameter: string;
    file: File;
    pathUrl: string;
    fileType: 'mp4' | 'zip'
}

export default class UploadFileService {
    private readonly maxChunkRetries: number = 5;
    private uploadUrl: string;
    private resumable: Resumable | null;
    private readonly file: File;
    private token: string;
    private parameter: string;
    private query: Object | undefined;
    private fileType: string

    constructor(token: string, config: ConfiguractionUpload, query: Object | undefined = undefined) {

        const { parameter, file, pathUrl, fileType } = config;

        this.resumable = null;
        this.file = file;
        this.token = "Bearer " + token;
        this.parameter = parameter;
        this.uploadUrl = process.env.apiURL + pathUrl;
        this.query = query;
        this.fileType = fileType;
    }

    cancelUpload() {
        if (this.resumable != null) {
            this.resumable.cancel();
        }
    }

    uploadFile(setProgress: any, uploadSuccess: any, uploadFailed: any) {
        this.handleUpload(setProgress, uploadSuccess, uploadFailed);
    }


    private handleUpload(setProgress: any, uploadSuccess: any, uploadFailed: any) {

        let resumable = new Resumable({
            target: this.uploadUrl,
            fileType: [this.fileType],
            headers: {
                'Accept': 'application/json',
                'Authorization': this.token
            },
            query: this.query,
            testChunks: false,
            maxChunkRetries: this.maxChunkRetries,
            fileParameterName: this.parameter,
        });


        resumable.on('fileAdded', function (file: any) {
            resumable.upload();
        });

        resumable.on('fileProgress', function (file: any) { // trigger when file progress update
            let progress = (file.progress() * 100).toFixed(2);

            setProgress(progress);
        });

        resumable.on('fileError', function (file, response) {
            uploadFailed();
        });

        resumable.on('fileSuccess', function (file: any, payload: any) {
            payload = JSON.parse(payload);
            uploadSuccess(payload);
        });
        // Upload File
        resumable.addFile(this.file);

        this.resumable = resumable;
    }

}
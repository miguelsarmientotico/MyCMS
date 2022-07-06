import { mainLevel } from "api/FetchData/rest/LevelsFetch";

//Paginación
export const PAGE_SIZE = 20;

//Tipos de Examenes 
export const EXAM_TYPE_AREA = 1;

//Roles
export const ADMIN = 'admin';
export const USER = 'user';

//URL de inicio
export const PAGE_HOME_ADMIN = "/evaluacion/admin/QuestionManager";
export const PAGE_HOME_USER = "/evaluacion/EvaluacionExamenes";

export const NUMBER_QUESTIONS_DEFAULT = 4;

export const IMG_LOADER_GIF = "/img/ajax-loader.gif"
export const IMG_ERROR_GIF = "/img/error.gif"

export const BREADCRUMB_TYPE_LEVEL = 1;
export const BREADCRUMB_TYPE_FILE = 2;

export const EXAM_CHECK_DATE_ERROR = "505"

// TABLEP

export const tablePaginatorTemplate = "FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown";
export const tableCurrentPageReportTemplate = "Mostrando del {first} al {last} de {totalRecords} registros";
export const tableEmptyMessage = "No hay registros";
export const tableResponsiveLayout = "scroll";
export const tableSize = "small";

export const tableRowsPerPageOptions = [5, 10, 25];
export const tableRows = 10;
// Estructura de Carpetas
export const LEVEL_ROOT_ID = mainLevel;

// Funciones de documentos
export const CREATE_LEVEL = 0;
export const CREATE_FOLDER = 1;
export const CREATE_FILE = 2;
export const CREATE_ESPECIFIC_FILE = 3;

export const FILE_CONTENT = "file";
export const LEVEL_CONTENT = "level";

//DOCUMENTOS
export const REV_A = 1;
export const REV_B = 2;
export const REV_C = 3;

//UPLOAD STATUS
export const READY_TO_UPLOAD = 0;
export const UPLOADING = 1;
export const UPLOADING_PAUSE = 5;
export const CANCEL_UPLOADING = 2;
export const ERROR_UPLOADING = 3;
export const UPLOADED_SUCCESSFULL = 4;
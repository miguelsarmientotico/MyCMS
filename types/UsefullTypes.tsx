
export type LevelEstructure = {
  id: number,
  name: string,
  imgUrl: string,
  description: string,
  parent_id: number,
  slug: string,
  files: FilesStructure[]
  images: ImagesEstructure[],
  levels: LevelEstructure[]
}

export type ImagesEstructure = {
  id: number,
  format: string,
  url: string,
  level_id: number,
  status: boolean,
  name?:any;
}
export type FileFolder = {
  id: number,
  name: string,
  description: string,
  tag: string,
  icon_url: string,
  cover_url: string,
  documentType: number,
  file_url: string,
  slug: string,
  parent_id: number,
  level_id: number,
  have_questions: boolean,
  is_pdf: boolean,
  is_video: boolean,
  status: boolean,
  code_primary: string,
  code_secondary: string,
  count_equipments_recent?: number,
  count_maps_recent?: number,
  count_documents_recent?: number,
  files: FilesStructure[]
}
export type FilesStructure = {
  id: number,
  name: string,
  description: string,
  tag: string,
  icon_url: string,
  cover_url: string,
  documentType: number,
  file_url: string,
  slug: string,
  parent_id: number,
  level_id: number,
  have_questions: boolean,
  is_pdf: boolean,
  is_video: boolean,
  status: boolean,
  count_documents: number,
  code_primary: string,
  code_secondary: string,
  count_equipments_recent?: number,
  count_maps_recent?: number,
  count_documents_recent?: number,
  historicals?: HistoricalFiles[]

}

export interface HistoricalFiles {
  id: number;
  name: string;
  tag: string;
  cover_url: string | null;
  file_url: string;
  principal: number;
  file_id: number;
  revision: number;
}

export type FileRecursiveStructure = {
  id: number,
  name: string,
  description: string,
  tag: string,
  icon_url: string,
  cover_url: string,
  documentType: number,
  file_url: string,
  slug: string,
  parent_id: number,
  level_id: number,
  have_questions: boolean,
  is_pdf: boolean,
  is_video: boolean,
  status: boolean,
  count_documents: number,
  code_primary: string,
  code_secondary: string,
  count_equipments_recent?: number,
  count_maps_recent?: number,
  count_documents_recent?: number,
  files: FileRecursiveStructure[]
}

export type QuestionLiteStructure = {
  id: number,
  title: string,
  file_id: number,
  question_level_id: number,
  question_level: QuestionLevelStructure
}

export type QuestionStructure = {
  id: number,
  title: string,
  file_id: number,
  options: OptionsStructure[],
  result_user: ResultUserStructure
  question_level: QuestionLevelStructure
}

export type OptionsStructure = {
  id: number,
  title: string,
  answer: number
}
export type ResultUserStructure = {
  id: number,
  answer: string,
  question: string,
  option: string,
  exam_result_id: number,
  question_id: number,
  option_id: number
}

export type QuestionLevelStructure = {
  id: number,
  title: string,
  description: string,
  value: number
}

export type BreadcrumbStructure = {
  id: number,
  name: string
}

export interface BreadCrumFull {
  id: number;
  type_data: number;
  name: string;
  description: null | string;
  imgUrl: null | string;
  tag: null | string;
  icon_url: null | string;
  cover_url: null | string;
  documentType: number | null;
  file_url: null | string;
  slug: null | string;
  code_primary: null | string;
  code_secondary: null | string;
  parent_id: number | null;
  level_id: number | null;
  is_pdf: boolean | null;
  is_video: boolean | null;
  have_questions: boolean | null;
  depth: number;
  path: number | string;
  status: boolean;
  icon_url_offline: null | string;
}

export interface IconStructure {
  id: number,
  name: string,
  tag: string | null,
  url: string,
}
export interface Navigation {
  id: number;
  name: string;
  imgUrl: null;
  description: null;
  parent_id: null | string;
  slug: null | string;
  deleted_at: null;
  created_at: Date;
  updated_at: Date;
  depth: number;
  path: string;
  status: boolean;
  files_childs: FilesChild[];
  children: Navigation[];
}

export interface FilesChild {
  id: number;
  name: string;
  description: null | string;
  tag: null;
  code_primary: null;
  code_secondary: null;
  icon_url: null | string;
  cover_url: null;
  documentType: number;
  file_url: null;
  slug: string;
  parent_id: null | string;
  level_id: string;
  is_pdf: boolean | null;
  is_video: boolean | null;
  have_questions: boolean | null;
  deleted_at: null;
  created_at: Date | string;
  updated_at: Date | string;
  count_documents_recent: number;
  count_equipments_recent: number;
  status: boolean;
  icon_url_offline: null | string;
  count_maps_recent: number;
}

export interface FileFolder {
  id: number;
  name: string;
  description: null;
  tag: null;
  code_primary: null;
  code_secondary: null;
  icon_url: string;
  cover_url: null;
  documentType: string;
  file_url: null;
  slug: string;
  parent_id: null;
  level_id: string;
  is_pdf: boolean;
  is_video: boolean;
  have_questions: boolean;
  deleted_at: null;
  created_at: Date;
  updated_at: Date;
  status: boolean;
  icon_url_offline: string;
}

export interface Image {
  id: number;
  format: string;
  url: string;
  name: string;
  level_id: string;
  deleted_at: null;
  created_at: Date;
  updated_at: Date;
  status: boolean;
}

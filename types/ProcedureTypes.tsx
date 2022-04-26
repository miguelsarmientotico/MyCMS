export interface Procedure {
  id: number | null;
  name: string;
  code: string;
  file_id: string;
  deleted_at?: string | null;
  created_at?: string;
  updated_at?: string;
  filter_maps?: Map[]
}
export interface ProcedureCreate {
  name: string;
  code: string;
  file_id: string;
}
export interface MapType {
  id: number | null,
  title: string,
  deleted_at: null,
  created_at: string,
  updated_at: string
}
export interface MapTypeCreate {
  title: string,
}
export interface Map {
  id: number | null;
  code: string;
  title: string;
  tag: string;
  description: string;
  order: string | null;
  file?: any | null;
  image_url?: string;
  type_data: string;
  procedure_id: string;
  type_id: string;
  parent_id: string | null;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
}
export interface MapCreate {
  code: string;
  title: string;
  tag: string;
  description: string;
  order: string | null;
  file?: any;
  type_data: string;
  procedure_id: string;
  type_id: string;
  parent_id: string | null;
}
export interface Category {
  id: number | null;
  name: string;
  code: string;
  created_at: string;
  updated_at: string;
}
export interface CategoryCreate {
  name: string;
  code: string;
}


export interface InformationLazo {
  color: string | null | undefined,
  tag: string | null | undefined,
  strategy: string | null | undefined,
  purpose: string | null | undefined,
  autoControl: string | null | undefined,
  actions?: any[]
}
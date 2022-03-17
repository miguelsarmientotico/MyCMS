export interface Procedure{
  id: number|null;
  name: string;
  code: string;
  file_id: string;
  deleted_at?: string|null;
  created_at?: string;
  updated_at?: string;
}
export interface ProcedureCreate{
  name: string;
  code:string;
  file_id:string;
}
export interface MapType{
  id: number|null,
  title: string,
  deleted_at: null,
  created_at: string,
  updated_at: string
}
export interface MapTypeCreate{
  title: string,
}
export interface Map{
  id: number|null;
  code: string;
  title: string;
  tag: string;
  description: string;
  order: string|null;
  file?: any|null;
  image_url?: string;
  type_data: string;
  procedure_id: string;
  type_id: string;
  parent_id: string|null;
  deleted_at: string|null;
  created_at: string;
  updated_at: string;
}
export interface MapCreate{
  code: string;
  title: string;
  tag: string;
  description: string;
  order: string|null;
  file?: any;
  type_data: string;
  procedure_id: string;
  type_id: string;
  parent_id: string|null;
}
export interface Category{
  id:number|null;
  name: string;
  code: string;
  created_at: string;
  updated_at: string;
}
export interface CategoryCreate{
  name: string;
  code: string;
}
export interface Shape{
  id: number|null;
  item_shape: null|string;
  name: string|null;
  instrument_shape: null|string;
  tag: null|string;
  description: null|string;
  cause_shape: null|string;
  solution_shape: null|string;
  types_shape: null|string;
  information_shape: null|string;
  coordinates_shape: string|null;
  type_shape: string|null;
  color_shape: string|null;
  state_shape: null|null;
  category_id: string|null;
  deleted_at: null|string;
  created_at: string;
  updated_at: string;
}
export interface ShapeCreate{
  item_shape: string;
  name: string;
  category_id: number|string;
  instrument_shape: string;
  tag: string;
  description: string;
  cause_shape: string;
  solution_shape: string;
  information_shape: string;
  map_id: number;
  actions: any[];
}
export interface Action{
  id: number|null;
  title: string;
  content: string;
  description: string;
  type_action: string;
  deleted_at: null|string;
  created_at: string;
  updated_at: string;
}
export interface ActionCreate{
  title: string;
  description: string;
  type_action: string;
  content: File|string
}

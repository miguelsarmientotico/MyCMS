export interface Shape {
  id?: number | null | any;
  item_shape: null | string;
  name: string | null;
  instrument_shape: null | string;
  tag: null | string;
  description: null | string;
  cause_shape: null | string;
  solution_shape: null | string;
  types_shape: null | string;
  information_shape: null | string;
  coordinates_shape?: string | null;
  type_shape: string | null;
  color_shape?: string | null;
  category_id: string | null;
  pivot?: Pivot | null;
  map_id?: number | null;
  actions?: Action[];
}

export interface Pivot {
  id_shape_from: number;
  id_shape_to: number;
  created_at: Date;
  updated_at: Date;
}

export interface ShapeCreate {
  item_shape: string;
  name: string;
  category_id: number | string;
  instrument_shape: string;
  tag: string;
  description: string;
  cause_shape: string;
  solution_shape: string;
  information_shape: string;
  map_id: number;
  actions: any[];
}

export interface Action {
  id: number | null;
  title: string;
  content: string;
  description: string;
  type_action: string;
  deleted_at: null | string;
  created_at: string;
  updated_at: string;
}

export interface ActionCreate {
  title: string;
  description: string;
  type_action: string;
  content: File | string
}

export interface Shape {
  id: number;
  item_shape: number;
  name: string | null | undefined;
  instrument_shape: string;
  tag: string;
  description: string;
  cause_shape: string;
  solution_shape: string;
  types_shape: null;
  information_shape: null;
  coordinates_shape: string;
  type_shape: number;
  color_shape: string;
  state_shape: null;
  category_id: number;
  pivot: Pivot;
}

export interface Pivot {
  id_shape_from: number;
  id_shape_to: number;
  created_at: Date;
  updated_at: Date;
}
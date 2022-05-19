import { TypeShapeContent } from "./MapShape";

export interface ShapePfdStore {
    color_shape: string,
    item_shape: string,
    name: string,
    tag: string,
    description: string,
    map_id: number,
    type_shape: TypeShapeContent,
    coordinates_shape?: any;
}
export interface ShapePfdUpdate {
    color_shape: string,
    item_shape: string,
    name: string,
    tag: string,
    description: string,
    map_id: number,
    type_shape: TypeShapeContent
    coordinates_shape: any;
}
export interface ShapePfd {
    id: number;
    color_shape: string,
    item_shape: string,
    name: string,
    tag: string,
    description: string,
    map_id: number,
    type_shape: TypeShapeContent
    coordinates_shape: any;
}


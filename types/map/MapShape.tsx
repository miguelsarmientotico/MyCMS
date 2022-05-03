export enum TypeShapeContent {
    INFORMATION = 1,
    VOID = 3,
}

export interface ShapeAlarmStore {
    item_shape: string;
    name: string;
    tag: string;
    instrument_shape: string;
    description: string;
    cause_shape: string;
    solution_shape: string;
    coordinates_shape?: any;
    type_shape: TypeShapeContent;
    color_shape: string;
    map_id: number | any;
}

export interface ShapeAlarmUpdate extends  ShapeAlarmStore {
    
}
export interface ShapeAlarm {
    id: number;
    item_shape: string;
    tag: string;
    instrument_shape: string;
    description: string;
    cause_shape: string;
    solution_shape: string;
    coordinates_shape?: any;
    type_shape: TypeShapeContent;
    color_shape: string;
    map_id: number | null;
}

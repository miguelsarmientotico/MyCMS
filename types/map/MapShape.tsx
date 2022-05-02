export enum TypeShapeContent {
    INFORMATION = 1,
    VOID = 3,
}

export interface ShapeAlarmStore {
    item_shape: string;
    name: String;
    tag: string;
    instrument_shape: string;
    description: string;
    cause_shape: string;
    solution_shape: string;
    coordinates_shape?: any;
    type_shape: TypeShapeContent;
    color_shape: string;
}

export interface ShapeAlarmUpdate extends  ShapeAlarmStore {
    
}

export interface ShapeAlarm extends  ShapeAlarmStore {
    id: number;
}

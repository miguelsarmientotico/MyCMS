export enum TypeShapeContent {
    INFORMATION = 1,
    VOID = 3,
}

export enum TypeActionContent {
    TABLA_HTML = 1,
    IMAGEN = 2,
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

export interface ShapeLazoStore {
    id: number;
    item_shape: string;
    tag: string;
    color_shape: string;
    description: string;
    cause_shape: string;
    solution_shape: string;
    type_shape: TypeShapeContent;
    map_id: number | any;
    coordinates_shape?: any;
    actions: number[] //id actions
}

export interface ShapeLazo {
    id: number;
    item_shape: string;
    tag: string;
    color_shape: string;
    description: string;
    cause_shape: string;
    solution_shape: string;
    type_shape: TypeShapeContent;
    map_id: number | null;
}

export interface ActionShape {
    id: number;
    title: string;
    description: string;
    type_action: TypeActionContent;
    content: any;
}

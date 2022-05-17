export interface CategoryStore {
    name: string;
    code: string | null;
    shapes_ids: any[];
}


export interface CategoryShapeUpdate {
    category_id: any;
    shapes_ids: any[];
}



export type EquipmentPart = {
    id: number;
    name: string;
    name_english: string;
    code: string;
    description_1: string,
    description_2: string,
    parent_id: string;
    main: string; // url image
    cover: string; // url image
};


export enum EnumEditEquipment {
    VIDEO = 0,
    DATA = 1,
    INTERACTIVO = 2,
    DOCUMENTOS = 3
}

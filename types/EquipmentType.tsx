export interface Equipments {
  id: number;
  code: string;
  name: string;
  name_english: string;
  main: null | string;
  cover: null | string;
  gift: null | string;
  description_1: string;
  description_2: string;
  type: string;
  url_iteractivo: string;
  video: string | null;
  video_imagen: string | null;
  file_id: null | string;
  parent_id: null | string;
  equipments_recursive: Equipments[];
  attachments: any[];
}
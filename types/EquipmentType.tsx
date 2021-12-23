export interface Equipments {
  id: number;
  code: string;
  name: string;
  name_english: string;
  main: null | string;
  cover: null | string;
  gift: null | string;
  description_1: string;
  description_2: null | string;
  type: string;
  url_iteractivo: null;
  video: null;
  video_imagen: null;
  file_id: null | string;
  parent_id: null | string;
  deleted_at: null;
  equipments_recursive: Equipments[];
  attachments: any[];
}
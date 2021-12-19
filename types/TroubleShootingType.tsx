export interface TroubleShooting {
  id: number;
  event: string;
  date: string;
  description: string;
  attributed_cause: string;
  superintendent: string;
  supervisor: string;
  operators: string;
  downtime: string;
  details: string;
  take_actions: string;
  results: string;
  equipment_id: number;
  deleted_at: null;
  created_at: string;
  updated_at: string;
  equipment: Equipment | null | undefined;
  attachments: Attachment[];
}

export interface Attachment {
  id: number;
  format: string;
  url: string;
  name: string;
  model_type: number;
  attachmentable_type: string;
  attachmentable_id: number;
  deleted_at: null;
  created_at: string;
  updated_at: string;
  base64: string;
  status: boolean;
}

export interface Equipment {
  id: number;
  file_id: null;
  code: string;
  name: string;
  name_english: string;
  main: null;
  cover: string;
  gift: null;
  description_1: string;
  description_2: string;
  type: number;
  url_iteractivo: null;
  video: null;
  video_imagen: null;
  parent_id: number;
  deleted_at: null;
  created_at: string;
  updated_at: string;
}
export interface Question {
  id: number,
  title: string;
  file_id: number;
  question_level_id: number;
  options: Option[] | undefined;
}

export interface Option {
  id: number,
  title: string;
  answer: number;
}

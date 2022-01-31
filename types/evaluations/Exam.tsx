import { ExamType } from "./ExamType";
import { Role } from "./Role";
export type Exam = {
    id?: number,
    title?: string,
    state?: number,
    begind_date?: string,
    end_date?: string,
    exam_type?: ExamType
};


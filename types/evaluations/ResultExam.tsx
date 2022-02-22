import { Exam } from "./Exam";
import { ExamType } from "./ExamType";
import { User } from "./User";

export type ResultExam = {
    id?: number,
    correct?: number,
    incorrect?: number,
    score?: number,
    end_date?: string,
    exam_type?: ExamType,
    exam?: Exam
    user?:User
};


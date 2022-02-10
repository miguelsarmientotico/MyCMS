import { Exam } from "./Exam";
import { ExamType } from "./ExamType";
import { Role } from "./Role";

export interface ExamUserResult extends  Exam {
    results: ResultExamScore[]  
}

export interface ResultExamScore{
    id?: number,
    correct?: number,
    incorrect?: number,
    score?: number,
    state?: number,
}


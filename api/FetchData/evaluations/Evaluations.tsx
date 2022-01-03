import { Question } from "types/EvaluationType";
import evaluations from "../AxiosInstance";


export const getQuestionInFile = async (id: any, token: any) => {
  return evaluations.get("/question/getByFileId/" + id, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const getQuestionByID = async (id: any, token: any) => {
  return evaluations.get(`/question/getEspecific/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  })
}


export const changeContainerQuestionState = async (id: any, state: any, token: any) => {
  return evaluations.post("/updateFile/stateQuestion/" + id,
    {
      have_questions: state
    },
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        accept: 'application/json',
      }
    });
}

export const logoutService = async (token:any) => {
  return evaluations.post("/logout",
    {
     
    },
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        accept: 'application/json',
      }
    });
}

export const addQuestionToFile = async (question: Question, token: any) => {
  return evaluations.post("/question/create", question,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        accept: 'application/json',
      }
    });
}

export const updateQuestionFile = async (id: any, question: any, token: any) => {
  return evaluations.put(`/question/update/${id}`, question, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const deleteQuestionFile = async (id: any, token: any) => {
  return evaluations.delete(`/question/delete/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}




import axios from "axios";
import { useSession } from "next-auth/client";
import { useState } from "react";
import AlertModalConfirm from "./AlertModalConfirm";

const RowItemQuestion = ({ question, position, openModal, setIdFileCurrent, setIdQuestionCurrent, setTypeModal, typeModal, setUpdateList }: any) => {
  const [session, loading] = useSession();
  const [alertOpen, setAlertOpen] = useState(false);
  function closeModalAlert() {
    setAlertOpen(false)
  }
  function openModalAlert() {
    setAlertOpen(true)
  }


  const deleteItem = async (functionResp:any) => {
    try {
      const resp = await axios.delete(process.env.apiURL + "/question/delete/" + question.id, {
        headers: {
          'Authorization': "Bearer " + session?.accessToken
        }
      });
      const respuesta = await resp.data.message;   
      functionResp(respuesta);
    } catch (error:any) {
      console.log("Error");
      console.log(error.response);
      functionResp(error.response.data.message)
    }
  }




  return (
    <div className="">
      <AlertModalConfirm 
      titulo={"Confirmar Eliminación"} 
      mensaje={question.title} 
      tipo={1} 
      closeModalAlert={closeModalAlert} 
      alertOpen={alertOpen} 
      actionFunction={deleteItem} 
      update={setUpdateList} />

      <div className="flex flex-col py-5 px-5">
        <div className="bg-gray-inco text-white p-3 rounded-t-md grid grid-flow-col">
          <div className="flex">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 bg-red-100 rounded" fill="none" viewBox="0 0 24 24" stroke="#d3262b">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <div className="pl-3 text-lg font-semibold">Pregunta N° {position + 1}</div>
          </div>

          <div className="justify-self-end flex flex-row space-x-2">
            <button className="flex flex-row rounded-md px-1 py-1 bg-green-500" type="button" onClick={() => {
              setTypeModal(false);
              setIdQuestionCurrent(question.id);
              openModal();
              console.log(typeModal)
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="white">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <span className="text-white font-medium">Editar</span>
            </button>
            <button className="flex flex-row rounded-md px-1 py-1 bg-red-500" onClick={() => {
              openModalAlert();
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="white">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
        <div className="p-3 border-l-8 border-yellow-inco">
          {
            <div dangerouslySetInnerHTML={{ __html: question.title }} />
          }
        </div>
        <div className="px-3 bg-yellow-inco rounded-b-sm text-white">
          {
            "Nivel: " + question.question_level.title
          }
        </div>
      </div>
    </div>
  )
}

export default RowItemQuestion

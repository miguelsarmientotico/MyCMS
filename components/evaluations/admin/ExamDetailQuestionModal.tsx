
import { getExamById } from "api/FetchData/evaluations/ExamsService";
import { toStringBegindDateExamLocal, toStringEndDateExamLocal } from "api/FetchData/evaluations/UtilDate";
import { useSession } from "next-auth/client";
import { Badge } from "primereact/badge";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { EXAM_TYPE_AREA } from "types/Constantes";

const ExamDetailQuestionModal = ({ exam, visible, close }: { exam: any, visible: any, close: any }) => {
  const [session, loading] = useSession();
  const [examDetail, setExamDetail] = useState<any>(null);
  const closeModal = () => {
    close();
    setExamDetail(null);
  }

  const getExam = async (id: any) => {
    const res = await getExamById(id, session?.accessToken);
    const payloadLevelData = await res.data;
    setExamDetail(payloadLevelData.data);
  }

  useEffect(() => {
    if (visible) {
      getExam(exam.id);
    }

  }, [visible])

  const levelAreaName = (files: any) => {
    let name = "";
    if (files && files.length > 0) {
      name = files[0]?.level?.name;
    }
    return name;
  }
  const renderFooter = () => {
    return (
      <div>
        <Button label="Cerrar" className=" p-button-sm p-button-info" onClick={closeModal} autoFocus />
      </div>
    );
  }

  const examArea = () => {
    return (<><div className="grid  md:grid-cols-4 mx-1 text-sm ">
      <div className="font-medium ">Área</div>
      <div className="col-span-3 text-gray-500">
        {examDetail?.questions_quantity_file ? <Badge value={levelAreaName(examDetail?.questions_quantity_file)} severity="info" className="mr-1"></Badge> : ""}
      </div>
    </div>
      <hr className="my-4"></hr>
      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Preguntas</div>
        <div className="col-span-3 text-gray-500">
          {examDetail?.questions_quantity_file.filter((fileItem: any) => fileItem.number_questions).map((fileItem: any) => (
            <p key={fileItem.id} className="mb-1"><Badge value={fileItem?.number_questions + ""} severity="warning" className="mr-1"></Badge >{fileItem?.name}</p>
          ))}
        </div>
      </div> </>)
  }
  const examGeneral = () => {
    return (<><div className="grid  md:grid-cols-4 mx-1 text-sm ">
      <div className="font-medium ">Áreas</div>
      <div className="col-span-3 text-gray-500">
        {examDetail?.questions_quantity_level?.filter((fileItem: any) => fileItem.number_questions).map((fileItem: any) => (
          <span key={fileItem.id} className="mb-1"><Badge value={fileItem?.name} severity="info" className="mr-1"></Badge ></span>
        ))}
      </div>
    </div>
      <hr className="my-4"></hr>
      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Preguntas</div>
        <div className="col-span-3 text-gray-500">
          {examDetail?.questions_quantity_level?.filter((fileItem: any) => fileItem.number_questions).map((fileItem: any) => (
            <p key={fileItem.id} className="mb-1"><Badge value={fileItem?.number_questions + ""} severity="warning" className="mr-1"></Badge >{fileItem?.name}</p>
          ))}
        </div>
      </div> </>)
  }
  const areaTitulo = (question: any, exam_type: any) => {
    if (exam_type == EXAM_TYPE_AREA) {
      return "AREA: " + question?.file?.name;
    } else {
      return "GENERAL:" + question?.file?.level?.name;
    }
  }
  return (
    <Dialog draggable={false} dismissableMask={true} header={exam?.title} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={closeModal}>

      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Titulo</div>
        <div className="col-span-3 text-gray-500">{exam?.title}</div>
      </div>
      <hr className="my-4"></hr>
      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Tipo</div>
        <div className="col-span-3 text-gray-500">{exam?.exam_type?.title}</div>
      </div>
      <hr className="my-4"></hr>
      {exam?.exam_type?.id == EXAM_TYPE_AREA ? examArea() : examGeneral()}
      <hr className="my-4"></hr>
      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Fecha de Inicio</div>
        <div className="col-span-3 text-gray-500">
          {exam && toStringBegindDateExamLocal(exam)}
        </div>
      </div>

      <hr className="my-4"></hr>
      <div className="grid  md:grid-cols-4 mx-1 text-sm ">
        <div className="font-medium ">Fecha de Fin</div>
        <div className="col-span-3 text-gray-500">
          {exam && toStringEndDateExamLocal(exam)}
        </div>
      </div>
      <hr className="my-4"></hr>
      {examDetail?.questions_answer?.map((item: any, index: any) => {
        return <div className="mb-4 border-2 shadow-lg p-6 grid grid-flow-row ">
          <div className="flex items-center ">
            <span className="tracking-wide text-md text-white  bg-secondcolor px-2 text-md">
              PREGUNTA N° {index + 1}
            </span>
            <span className="ml-4 font-semibold text-md ">
              {areaTitulo(item, examDetail?.exam_type_id)}
            </span>
          </div>
          <div className="mt-4 text-sm ">
            <span dangerouslySetInnerHTML={{ __html: item?.title }} />
          </div>
          <div className="mt-4">
          {item.options.map((option: any) => {
           return <div className="text-sm mt-2">
              {option.is_answer == 1 ? (<span className="option-success ">
                <i className="pi pi-check" />
              </span>) : <span className="option-danger ">
                <i className="pi pi-times" />
              </span>}

              {option?.title}
            </div>
          })}
          </div>

          <div>

          </div>

        </div>
      })}

    </Dialog>
  )
}

export default ExamDetailQuestionModal

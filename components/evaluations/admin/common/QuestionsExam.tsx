import React from 'react'
import { EXAM_TYPE_AREA } from 'types/Constantes';
import OptionExam from './OptionExam';


const QuestionsExam = ({ questions, examType }: any) => {
  const areaTitulo = (question: any) => {
    if (examType == EXAM_TYPE_AREA) {
      return "AREA: " + question?.file?.name;
    } else {
      return "GENERAL: " + question?.file?.level?.name;
    }
  }
  return (
    <div>
      {questions?.map((item: any, index: any) => {
        return <div className="mb-4 border-2 shadow-lg p-6 grid grid-flow-row ">
          <div className="flex items-center ">
            <span className="tracking-wide text-md text-white  bg-colorbottom1 px-2 text-sm">
              PREGUNTA N° {index + 1}
            </span>
            <span className="ml-4 font-semibold text-sm ">
              {areaTitulo(item)}
            </span>
          </div>
          <div className="mt-4 text-sm ">
            <span dangerouslySetInnerHTML={{ __html: item?.title }} />
          </div>
          <div className="mt-4">
            {item.options.map((option: any) => {
              return <div className="text-sm mt-2">
                <OptionExam title={option?.title} status={option?.is_answer} />
              </div>
            })}
          </div>
          <div>
          </div>
        </div>
      })}
    </div>
  );
}

export default QuestionsExam

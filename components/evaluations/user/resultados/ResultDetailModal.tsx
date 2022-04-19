
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import RadarChart from "../../admin/charts/RadarChart";
import { getResultExamById } from "api/FetchData/evaluations/ExamResultsService";
import { useGetCustomSession } from "hooks/useCustomSession";
const ResultDetailModal = ({ data, visible, close, title }: any) => {

  const initialchartData = {
    labels: [],
    data: [],
    title: "Puntaje"
  };
  const session= useGetCustomSession();
  const [examResultDetail, setExamResultDetail] = useState<any>(null);
  const [chartData, setCharData] = useState<any>(initialchartData);
  const EXAM_TYPE_AREA = 1;
  const closeModal = () => {
    close();
    setExamResultDetail(null);
    setCharData(initialchartData);
  }

  const renderFooter = () => {
    return (
      <div>
        <Button label="Cerrar" className=" p-button-sm" onClick={closeModal} autoFocus />
      </div>
    );
  }

  const extraerValuesArea = (examResultDetail: any) => {

    let total = examResultDetail.exam.questions_quantity_file.filter((item: any) => item.number_questions > 0).map((file: any) => ({ file_id: file.id, number_questions: file.number_questions, number_questions_correct: 0 }));

    examResultDetail.results.forEach((result: any) => {
      let file_id = result.question.file_id;


      let itemTotal = total.find((item: any) => {
        return item.file_id == file_id
      });
      itemTotal.number_questions_correct += result.answer;
    })
    const values = total.map((item: any) => {
      return (item.number_questions_correct / item.number_questions) * 100
    })

    return values;

  }

  const extraerValuesGeneral = (examResultDetail: any) => {

    let total = examResultDetail.exam.questions_quantity_level.filter((item: any) => item.number_questions > 0).map((level: any) => ({ level_id: level.id, number_questions: level.number_questions, number_questions_correct: 0 }));

    examResultDetail.results.forEach((result: any) => {
      let level_id = result.question.file.level_id;
      let itemTotal = total.find((item: any) => {
        return item.level_id == level_id
      });
      itemTotal.number_questions_correct += result.answer;
    })
    const values = total.map((item: any) => {
      return (item.number_questions_correct / item.number_questions) * 100
    })

    return values;

  }


  const extraerLabels = (examResultDetail: any) => {

    if (examResultDetail.exam.exam_type_id == EXAM_TYPE_AREA) {
      const labels = examResultDetail.exam.questions_quantity_file.filter((item: any) => item.number_questions > 0).map((file: any) => file.name);
      return labels;
    } else {
      const labels = examResultDetail.exam.questions_quantity_level.filter((item: any) => item.number_questions > 0).map((level: any) => level.name);
      return labels;
    }
  }

  const extraerValues = (examResultDetail: any) => {
    if (examResultDetail.exam.exam_type_id == EXAM_TYPE_AREA) {
      return extraerValuesArea(examResultDetail);
    } else {
      const labels = extraerValuesGeneral(examResultDetail);
      return labels;
    }
  }
  const getExamResult = async (id: any) => {

    const res = await getResultExamById(id, session?.accessToken);
    const payloadLevelData = await res.data;

    setExamResultDetail(payloadLevelData.data);

    const labels = extraerLabels(payloadLevelData.data);
    const values = extraerValues(payloadLevelData.data);
    console.log(labels, values, "HOLAL");
    setCharData({ ...chartData, labels: labels, data: values });
  }
  useEffect(() => {
    if (visible) {
      getExamResult(data.id);
    }

  }, [visible])



  return (
    <Dialog draggable={false} dismissableMask={true} header={title} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={closeModal}>
      {examResultDetail && <div className="border-2 shadow-lg p-6 ">
        <RadarChart labels={chartData.labels} title={chartData.title} data={chartData.data} />
      </div>}
    </Dialog>
  )
}

export default ResultDetailModal

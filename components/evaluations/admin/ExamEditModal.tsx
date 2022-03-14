import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "./forms/CustomInput";
import CustomDropdown from "./forms/CustomDropdown";
import CustomInputDate from "./forms/CustomInputDate";
import moment from "moment";
import { editExam, getAreaQuestionById, getExamById, getGeneralQuestions, getLevelsExam } from "api/FetchData/evaluations/ExamsService";
import { getTypeExamAll } from "api/FetchData/evaluations/TypeExamsService";
import { begindDateExamLocal, endDateExamLocal, getTimeZone } from "api/FetchData/evaluations/UtilDate";
import { EXAM_TYPE_AREA } from "types/Constantes";
import CustomSpinner from "./utilities/CustomSpinner";
import { useGetCustomSession } from "hooks/useCustomSession";
const ExamEditModal = ({ exam, visible, close, onSuccess, onError }: any) => {
  const session= useGetCustomSession();
  const [examTypes, setExamTypes] = useState<any[]>([]);
  const [levels, setLevels] = useState<any[]>([]);
  const [questions, setQuestions] = useState<any[]>([]);
  const [errorArea, setErrorArea] = useState<String>("");
  const [loading, setLoading] = useState<any>(false);
  const formik = useFormik({
    initialValues: {
      title: "",
      begind_date: "",
      end_date: "",
      exam_type_id: "",
      level_id: "",
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Campo requerido"),
      exam_type_id: Yup.string().required("Seleccione un tipo"),
      begind_date: Yup.date().required("Campo Requerido"),
      end_date: Yup
        .date().required("Campo Requerido")
        .when(
          "begind_date",
          (begind_date, schema) => begind_date && schema.min(begind_date, "La fecha de finalización no puede ser anterior a la fecha de inicio")),
    }),
    onSubmit: (valores) => onSubmit(valores)
  });



  const procesarQuestions = () => {
    let data = questions.map((item: any) => {
      return { id: item.id, cantidad: item.cantidad }
    })
    return data;
  }
  const preguntasMinimasExamen = () => {
    const isValid = questions.some((item) => {
      return item.cantidad > 0;
    });
    return isValid;
  };

  const validarQuestions = () => {

    const isValid = questions.every((item) => {
      return item.cantidad >= 0 && item.cantidad <= item.questions_count_max;
    });
    return isValid;
  }
  const errorResponse = (errorMessage: any) => {
    setLoading(false);
    onError(errorMessage);
  }
  const onSubmit = async (formulario: any) => {

    let preguntasValidas = validarQuestions();
    let preguntasMinimas = preguntasMinimasExamen();
    if (preguntasValidas && preguntasMinimas) {
      let begind_date = moment(formulario.begind_date).format("DD/MM/YYYY HH:mm");
      let end_date = moment(formulario.end_date).format("DD/MM/YYYY HH:mm");
      let questions = procesarQuestions();
      let data = { ...formulario, parents: [...questions], begind_date, end_date, time_zone: getTimeZone() };

      if (formulario.exam_type_id == EXAM_TYPE_AREA) {

        if (!formulario.level_id) {
          setErrorArea("Seleccione un área");
          return
        }
      } else {
        data = { ...data, level_id: "" }
      }
      console.log("Editando un examen...", data);
      setLoading(true);
      editExam(exam.id, data, session?.accessToken).then(() => {
        setLoading(false);
        onSuccess();
        closeModal();
      }).catch(errorResponse);

    } else if (!preguntasMinimas) {
      onError("El examen debe contener al menos una pregunta")
    } else {
      console.log("Numero de Preguntas no valido o Area no seleccionada");
    }

  }

  const resetForm = () => {
    formik.resetForm();
    formik.values.title = "",
      formik.values.begind_date = "",
      formik.values.end_date = "",
      formik.values.exam_type_id = "",
      formik.values.level_id = "",

      setQuestions([]);
    setErrorArea("");
    setLoading(false);
  }


  const closeModal = () => {
    close();
    resetForm();
  }

  const getExamTypes = async () => {
    const res = await getTypeExamAll(session?.accessToken);
    const payloadLevelData = await res.data;
    setExamTypes(payloadLevelData.data);

  }
  const getLevels = async () => {
    const res = await getLevelsExam(session?.accessToken);
    const payloadLevelData = await res.data;
    setLevels(payloadLevelData.data);
  }
  const questionsClear = (data: any[]) => {

    let questions = data.map((item) => {
      return {
        id: item.id,
        name: item.name,
        cantidad: 0,
        questions_count_max: item.questions_count,
        errorMessage: "",
      }
    });
    return questions;
  }
  const getGeneral = async () => {
    const res = await getGeneralQuestions(session?.accessToken);
    const payloadLevelData = await res.data;
    setQuestions(questionsClear(payloadLevelData.data));
    console.log(payloadLevelData.data);
  }

  const getArea = async (id: any) => {
    const res = await getAreaQuestionById(id, session?.accessToken);
    const payloadLevelData = await res.data;
    setQuestions(questionsClear(payloadLevelData.data));
  }


  const setQuestionsClear = (data: any[], current: any[]) => {

    let questions = data.map((item) => {
      let itemTotal = current.find((itemCurrent: any) => {
        return itemCurrent.id == item.id;
      });
      if (itemTotal) {
        return {
          id: item.id,
          name: item.name,
          cantidad: itemTotal.number_questions,
          questions_count_max: item.questions_count,
          errorMessage: "",
        }
      } else {
        return {
          id: item.id,
          name: item.name,
          cantidad: 0,
          questions_count_max: item.questions_count,
          errorMessage: "",
        }
      }
    });
    return questions;
  }
  const setGeneral = async () => {
    const res = await getGeneralQuestions(session?.accessToken);
    const payloadLevelData = await res.data;
    const res2 = await getExamById(exam.id, session?.accessToken);
    const payloadLevelData2 = res2.data;
    console.log("Gneral:", payloadLevelData2.data.questions_quantity_level);

    let data = payloadLevelData.data;
    let dataCurrent = payloadLevelData2.data.questions_quantity_level;
    setQuestions(setQuestionsClear(data, dataCurrent));
  }

  const setArea = async () => {

    const res2 = await getExamById(exam.id, session?.accessToken);
    const payloadLevelData2 = res2.data;
    const id = payloadLevelData2.data.questions_quantity_file[0]?.level_id;
    if (id) {
      formik.values.level_id = id;
      const res = await getAreaQuestionById(id, session?.accessToken);
      const payloadLevelData = await res.data;


      let data = payloadLevelData.data;
      let dataCurrent = payloadLevelData2.data.questions_quantity_file;
      setQuestions(setQuestionsClear(data, dataCurrent));
    }


  }

  const handleChangeArea = (e: any) => {
    if (errorArea) {
      setErrorArea("");
    }
    setQuestions([]);
    let level_id = e.target.value;
    if (formik.values.exam_type_id == EXAM_TYPE_AREA.toString()) {
      getArea(level_id);
    }
    formik.handleChange(e);
  }

  const handleChangeTypeExam = (e: any) => {
    if (errorArea) {
      setErrorArea("");
    }
    setQuestions([]);
    let exam_type_id = e.target.value;

    if (exam_type_id == EXAM_TYPE_AREA) {
      if (formik.values.level_id) {

        getArea(formik.values.level_id);
      }

    } else {
      getGeneral();
    }
    formik.handleChange(e);
  }


  useEffect(() => {
    if (visible) {
      resetForm();
      let begind_date_local = begindDateExamLocal(exam);
      let end_date_local = endDateExamLocal(exam);
      formik.values.begind_date = moment(begind_date_local).format('YYYY-MM-DDTHH:mm')
      formik.values.end_date = moment(end_date_local).format('YYYY-MM-DDTHH:mm')
      formik.values.title = exam.title;
      formik.values.exam_type_id = exam.exam_type.id;

      getExamTypes();
      if (exam.exam_type_id == EXAM_TYPE_AREA) {
        getLevels();
        setArea();

      } else {
        setGeneral();
      }
    }

  }, [visible])


  const handleChangeQuestion = (e: any, index: any) => {
    let cantidad = e.target.value;
    let data = [...questions];
    data[index].cantidad = cantidad;
    if (cantidad >= 0 && cantidad <= data[index].questions_count_max) {
      data[index].errorMessage = ""
    } else {
      data[index].errorMessage = "Numero de Preguntas no valido"
    }
    setQuestions(data);
  }
  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" onClick={closeModal} className="p-button-text p-button-sm" />
        <Button label="Guardar" className=" p-button-sm p-button-info" onClick={() => formik.handleSubmit()} autoFocus />
      </div>
    );
  }

  return (
    <Dialog header="Examen" draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={closeModal}>
      <CustomSpinner state={loading}></CustomSpinner>
      <div className="flex flex-wrap w-full">
        <div className=" md:w-2/3 w-full">
          <div className="md:mr-3">
            <CustomInput
              label="Nombre"
              name="title"
              value={formik.values.title}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              touchedError={formik.errors.title && formik.touched.title}
              errors={formik.errors.title}
            />
          </div>

        </div>
        <div className="md:w-1/3 w-full">

          <CustomDropdown
            label="Tipo"
            name="exam_type_id"
            placeholder="Selecciona el Tipo"
            options={examTypes}
            value={formik.values.exam_type_id}
            optionLabel="description"
            optionValue="id"
            onChange={handleChangeTypeExam}
            touchedError={formik.errors.exam_type_id && formik.touched.exam_type_id}
            errors={formik.errors.exam_type_id}
          />

        </div>

      </div>
      <div className={formik.values.exam_type_id == EXAM_TYPE_AREA.toString() ? "" : "hidden"}>
        <CustomDropdown
          label="Área"
          name="level_id"
          placeholder="Selecciona el área"
          options={levels}
          value={formik.values.level_id}
          optionLabel="name"
          optionValue="id"
          onChange={handleChangeArea}
          touchedError={formik.errors.level_id && formik.touched.level_id}
          errors={formik.errors.level_id}
        />
        <small className="p-error p-d-block">{errorArea}</small>
      </div>

      <div className="my-5">

        {questions.map((item: any, index) => (<div key={item.id} className="flex flex-wrap w-full my-2">
          <div className=" md:w-2/3 w-full my-auto">
            <div className="md:mr-3">
              {item.name}
            </div>
            <small className="p-error p-d-block">{item.errorMessage}</small>
          </div>
          <div className="md:w-1/3 w-full text-right">
            <input required type="number" max={item.questions_count_max} value={item.cantidad} onChange={(e) => handleChangeQuestion(e, index)} className="w-12  border focus:outline-none focus:text-gray-600  p-1" />

          </div>
        </div>))}


      </div>


      <div className="flex flex-wrap w-full">
        <div className=" md:w-1/2 w-full">
          <div className="md:mr-2">
            <CustomInputDate label="Inicio" name="begind_date"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.begind_date}
              touchedError={formik.errors.begind_date && formik.touched.begind_date}
              errors={formik.errors.begind_date}
            ></CustomInputDate>
          </div>
        </div>
        <div className="md:w-1/2 w-full">
          <div className="md:ml-2">
            <CustomInputDate label="Fin" name="end_date"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.end_date}
              touchedError={formik.errors.end_date && formik.touched.end_date}
              errors={formik.errors.end_date}
            ></CustomInputDate>
          </div>
        </div>

      </div>

    </Dialog>
  )
}


export default ExamEditModal

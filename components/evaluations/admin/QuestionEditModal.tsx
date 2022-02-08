import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomDropdown from "./forms/CustomDropdown";
import { useSession } from "next-auth/client";
import CustomTextHtml from "./forms/CustomTextHtml";
import { addQuestionToFile, getQuestionByID, updateQuestionFile } from "api/FetchData/evaluations/Evaluations";
import { useRouter } from "next/router";
import CustomOptionsQuestion from "./forms/CustomOptionsQuestion";
import CustomSpinner from "./utilities/CustomSpinner";


const levelQuestion = [
  { name: 'Básico', value: 1 },
  { name: 'Intermedio', value: 2 },
  { name: 'Avanzado', value: 3 },
]


const QuestionEditModal = ({ question, visible, close, onSuccess, onError }: any) => {
  const router = useRouter();
  const [session] = useSession();
  const [options, setOptions] = useState<any[]>([]);
  const [loading , setLoading] = useState<any>(false);

  const formik = useFormik({
    initialValues: {
      title: "",
      exam_type_id: "",
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Escriba texto"),
      exam_type_id: Yup.string().required("Seleccione un tipo"),
    }),
    onSubmit: (valores) => onSubmit(valores)
  });

  const [optionsError, setOptionsError] = useState<any>("")


  const setOptionsQuestion = (options: any[]) => {

    let optionsData = options.map(item => {
      return {
        value: item.title,
        errorMessage: "",
        checked: item.answer
      }
    })
    setOptions(optionsData);
  }
  const getQuestion = async () => {
    const resp = await getQuestionByID(question.id, session?.accessToken);
    const payload = await resp.data;
    setOptionsQuestion(payload.data.options)
  }

  const validarQuestions = () => {
    const isValid = options.every((item) => {
      return item.value;
    });
    return isValid;
  }
  const isSelectOption = () => {
    const isValid = options.some((item) => item.checked);
    return isValid;
  }
  const showErrorOptions = () => {
    let data = options.map(item => {
      if (!item.value) {
        return { ...item, errorMessage: "Escriba texto" }
      }
      return item;
    })
    setOptions(data);
  }
  const procesarOptions = (options: any[]) => {
    let dataOptions = options.map((item: any) => {
      let option = {
        answer: item.checked,
        title: item.value
      }
      return option;
    })
    return dataOptions;
  }
  const errorResponse = (errorMessage: any) => {
    onError(errorMessage);
    setLoading(false);
  }
  const onSubmit = async (formulario: any) => {
    if (optionsError) {
      setOptionsError("");
    }
    let optionsRequired = validarQuestions();
    let optionSelect = isSelectOption();
    if (optionsRequired && optionSelect) {
      setLoading(true)
      updateQuestionFile(question.id,
        {
          id: 0,
          title: formulario.title,
          file_id: router.query.file,
          question_level_id: formulario.exam_type_id,
          options: procesarOptions(options)
        },
        session?.accessToken
      ).then((response) => {
        setLoading(false);
        onSuccess();
        closeModal()
      }).catch(errorResponse);
    } else if (!optionsRequired) {
      showErrorOptions();
    } else if (!optionSelect) {
      setOptionsError("Seleccione la opcion correcta");
    }

  }
  const resetForm = () => {
    formik.resetForm();
    formik.values.title = "";
    formik.values.exam_type_id = ""
    setOptionsError("");
    setOptions([]);
    setLoading(false);
  }

  const closeModal = () => {
    close();
    resetForm();
  }

  useEffect(() => {
    if (visible) {
      resetForm();
      formik.values.title = question.title;
      formik.values.exam_type_id = question.question_level_id
      getQuestion();
    }

  }, [visible])
  const handleChangeTitle = (text: any) => {
    formik.values.title = text;
  }

  const handleChangeOption = (e: any, index: any) => {
    let value = e.target.value;
    let data = [...options];
    data[index].value = value;
    if (value) {
      data[index].errorMessage = ""
    } else {
      data[index].errorMessage = "Escriba texto"
    }
    setOptions(data);
  }

  const createOption = () => {
    let data = [...options];
    data.push({
      value: "",
      errorMessage: "",
      checked: false,
    });
    setOptions(data);
  }

  const deleteOption = (option: any) => {
    if (options.length > 2) {
      let data = options.filter((item) => item != option);
      setOptions(data);
    }
  }

  const selectOption = (option: any) => {
    let data = options.map(item => {
      if (item != option) {
        item.checked = false;
      }
      else {
        if (optionsError) {
          setOptionsError("");
        }
        item.checked = !item.checked;
      }
      return item;
    })
    setOptions(data);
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
    <Dialog header="Editar Pregunta" draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={closeModal}>
      <CustomSpinner state={loading}></CustomSpinner>
      <div className="flex flex-wrap w-full">
        <div className="w-full py-1">
          <CustomDropdown
            label="Nivel"
            name="exam_type_id"
            placeholder="Selecciona el Nivel de Pregunta"
            options={levelQuestion}
            value={formik.values.exam_type_id}
            optionLabel="name"
            optionValue="value"
            onChange={formik.handleChange}
            touchedError={formik.errors.exam_type_id && formik.touched.exam_type_id}
            errors={formik.errors.exam_type_id}
          />

        </div>
        <div className="w-full">
          <CustomTextHtml label="Titulo" onChange={handleChangeTitle} errors={formik.errors.title} value={formik.values.title}></CustomTextHtml>
        </div>
      </div>
      <div className="my-1">
        
        {options && options.length > 0 && <CustomOptionsQuestion
          label="Opciones"
          options={options}
          selectOption={selectOption}
          deleteOption={deleteOption}
          addOption={createOption}
          onChange={handleChangeOption}
          errors={optionsError}
        >
        </CustomOptionsQuestion>}

      </div>



    </Dialog>
  )
}

export default QuestionEditModal

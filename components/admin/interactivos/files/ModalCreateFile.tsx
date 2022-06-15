import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import { useRouter } from "next/router";
import { LEVEL_ROOT_ID } from "types/Constantes";
import { TIPO_DOCUMENTO_CARPETA_CONTENEDORA } from "types/FolderTypes";
import CustomSelect from "components/evaluations/admin/forms/CustomSelect";


interface FolderType {
  id: number;
  name: string;
}
interface PropsModalCreateFile {
  visible: boolean,
  close: () => void,
  saveData: (data: any) => void;
  folderTypes: FolderType[]
}

const ModalCreateFile = ({ visible, close, saveData, folderTypes }: PropsModalCreateFile) => {
  const router = useRouter();
  const [documentType, setDocumentType] = useState<number>(TIPO_DOCUMENTO_CARPETA_CONTENEDORA);
  const formik = useFormik({
    initialValues: {
      name: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Campo requerido"),
    }),
    onSubmit: (valores) => onSubmit(valores)
  });

  const onSubmit = async (formulario: any) => {
    let data = { ...formulario, documentType};
   saveData(data);
  }

  const resetForm = () => {
    formik.resetForm();
    setDocumentType(TIPO_DOCUMENTO_CARPETA_CONTENEDORA);
  }

  useEffect(() => {
    if (visible) {
      resetForm();
    }

  }, [visible])

  const handleSelect = (objectSelect: { value: any }) => {
    setDocumentType(objectSelect.value);
  }
  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={close} />
        <Button label="Guardar" icon="pi pi-check" className="p-button-text" onClick={() => formik.handleSubmit()} />

      </div>
    );
  }

  return (
    <Dialog header="Crear Folder" draggable={false} visible={visible} breakpoints={{ '960px': '50vw', '640px': '90vw' }} style={{ width: '40vw', minHeight: "30rem" }} footer={renderFooter} onHide={close}>
      <div >
        <CustomSelect
          label="Seleccione el Tipo de carpeta nuevo"
          onChange={handleSelect}
          options={folderTypes}
          optionLabel="name"
          optionValue='id'
          value={documentType}
          maxMenuHeight={200}
        />

        <CustomInput
          label="Nombre"
          name="name"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touchedError={formik.errors.name && formik.touched.name}
          errors={formik.errors.name}
        />
      </div>
    </Dialog>
  )
}

export default ModalCreateFile

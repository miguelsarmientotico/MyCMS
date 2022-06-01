import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useRef, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import { errorValidations } from "pages/api/servicios/validationsError";
import { changePassword,  encryptarPassword } from "api/FetchData/evaluations/UserService";
import CustomInputPassword from "components/evaluations/admin/forms/CustomInputPassword";

import { Toast } from "primereact/toast";
import { useGetCustomSession } from "hooks/useCustomSession";
import CustomSpinner from "components/evaluations/admin/utilities/CustomSpinner";

const UserPasswordModal = ({ visible, close }: any) => {
  const session = useGetCustomSession();
  const toast = useRef<any>(null);
  const formik = useFormik({
    initialValues: {
      password_current: "",
      password_new: "",
      password_new_confirm: ""
    },
    validationSchema: Yup.object({
      password_current: Yup.string().required("Campo requerido"),
      password_new: Yup.string().required("Campo requerido").min(4, "Mínimo 4 caracteres"),
      password_new_confirm: Yup.string().required('Campo requerido')
        .oneOf([Yup.ref('password_new'), null], "Las contraseñas no coinciden")
    }),
    onSubmit: (valores) => onSubmit(valores)
  });
  const [loading, setLoading] = useState<any>(false);
  const onSubmit = async (formulario: any) => {
    let data = {
      'password': encryptarPassword(formulario.password_current),
      'newPassword': encryptarPassword(formulario.password_new)
    }
    setLoading(true)
    changePassword(data, session?.accessToken).then((rpta) => {
      setLoading(false)
      closeModal();
      onSuccess();
    }).catch(errorResponse);
  }

  const resetForm = () => {
    formik.resetForm();
    setLoading(false);
  }

  const closeModal = () => {
    close();
    resetForm();
  }


  const errorResponse = (message:any) => {
    setLoading(false)
      onError(message);
  };

  const onSuccess = () => {
    toast.current.show({ severity: 'info', summary: 'Confirmación', detail: 'Operacion Exitosa', life: 3000 });
  }

  const onError = (message: any = "Ocurrio un error") => {
    toast.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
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
    <div>
      <Toast ref={toast} />
      <Dialog header="Cambiar Contraseña" visible={visible} draggable={false} breakpoints={{ '960px': '35vw', '640px': '45vw' }} style={{ width: '30vw' }} footer={renderFooter} onHide={closeModal}>
      <CustomSpinner state={loading}></CustomSpinner>
        <CustomInputPassword
          label="Contraseña actual"
          name="password_current"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touchedError={formik.errors.password_current && formik.touched.password_current}
          errors={formik.errors.password_current}
        />
        <CustomInputPassword
          label="Nueva Contraseña"
          name="password_new"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touchedError={formik.errors.password_new && formik.touched.password_new}
          errors={formik.errors.password_new}
        />
        <CustomInputPassword
          label="Repita la nueva Contraseña"
          name="password_new_confirm"
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          touchedError={formik.errors.password_new_confirm && formik.touched.password_new_confirm}
          errors={formik.errors.password_new_confirm}
        />
      </Dialog>
    </div>
  )
}

export default UserPasswordModal

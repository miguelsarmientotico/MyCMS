import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import CustomDropdown from "components/evaluations/admin/forms/CustomDropdown";
import { errorValidations } from "pages/api/servicios/validationsError";
import { createUser } from "api/FetchData/evaluations/UserService";
import { useSession } from "next-auth/client";
import { getUsersRoles } from "api/FetchData/evaluations/RolesService";


const UserCreateModal = ({ visible, close, onSuccess, onError }: any) => {
  const [session, loading] = useSession();
  const EVALUACION = 2;
  const [roles, setRoles] = useState<any[]>([]);
  const formik = useFormik({
    initialValues: {
      name: "",
      surname: "",
      phone: "",
      email: "",
      system_type: EVALUACION,
      role_id: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Campo requerido"),
      surname: Yup.string().required("Campo requerido"),
      email: Yup.string().required("Campo requerido").email("El correo electrónico debe ser un correo electrónico válido"),
      role_id: Yup.string().required("Seleccione un rol")
    }),
    onSubmit: (valores) => onSubmit(valores)
  });

  const onSubmit = async (formulario: any) => {
    let roles = [formulario.role_id];
    let data = { ...formulario, roles };
    createUser(data, session?.accessToken).then((rpta) => {
      closeModal();
      onSuccess();
    }).catch(errorResponse);
  }

  const resetForm = () => {
    formik.resetForm();

  }

  const closeModal = () => {
    close();
    resetForm();
  }

  const getRoles = async () => {
    const res = await getUsersRoles(session?.accessToken);
    const payloadLevelData = await res.data;
    setRoles(payloadLevelData.data);

  }

  const errorResponse = (({ response }: any) => {
    if (response.status == 400) {
      let errors = errorValidations(response.data);
      let message = (<>{errors.map((item: any) => (<>{item}<br></br></>))}
      </>);
      onError(message);
    } else if(response.status == 409) {
      let message = response.data.message;
      onError(message);
    } 
    else {
      onError();
    }
  });

  useEffect(() => {
    if (visible) {
      getRoles();
    }

  }, [visible])


  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" onClick={closeModal} className="p-button-text p-button-sm" />
        <Button label="Guardar" className=" p-button-sm p-button-info" onClick={() => formik.handleSubmit()} autoFocus />
      </div>
    );
  }

  return (
    <Dialog header="Usuario" visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={closeModal}>
      <CustomInput
        label="Nombres"
        name="name"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.name && formik.touched.name}
        errors={formik.errors.name}
      />
      <CustomInput
        label="Apellidos"
        name="surname"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.surname && formik.touched.surname}
        errors={formik.errors.surname}
      />

      <CustomInput
        label="Email"
        name="email"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.email && formik.touched.email}
        errors={formik.errors.email}
      />

      <CustomInput
        label="Teléfono"
        name="phone"
        onChange={formik.handleChange}
      />

      <CustomDropdown
        label="Rol"
        name="role_id"
        placeholder="Selecciona el Rol"
        options={roles}
        value={formik.values.role_id}
        optionLabel="description"
        optionValue="id"
        onChange={formik.handleChange}
        touchedError={formik.errors.role_id && formik.touched.role_id}
        errors={formik.errors.role_id}
      />

    </Dialog>
  )
}

export default UserCreateModal

import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { errorValidations } from "pages/api/servicios/validationsError";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import CustomDropdown from "components/evaluations/admin/forms/CustomDropdown";
import { editUser } from "api/FetchData/evaluations/UserService";
import { getUsersRoles } from "api/FetchData/evaluations/RolesService";
import CustomSpinner from "components/evaluations/admin/utilities/CustomSpinner";
import { useGetCustomSession } from "hooks/useCustomSession";


const UserEditModal = ({ user, visible, close, onSuccess, onError }: any) => {
  const session= useGetCustomSession();
  const [roles, setRoles] = useState<any[]>([]);
  const formik = useFormik({
    initialValues: {
      name: "",
      surname: "",
      phone: "",
      email: "",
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
  const [loading, setLoading] = useState<any>(false);



  const errorResponse = (message: any) => {
    setLoading(false);
    onError(message);
  };

  const onSubmit = async (formulario: any) => {
    let roles = [formulario.role_id];
    let data = { ...formulario, roles };
    setLoading(true);
    editUser(user.id, data, session?.accessToken).then((rpta) => {
      setLoading(false);
      closeModal();
      onSuccess();
    }).catch(errorResponse)
  }

  const resetForm = () => {
    formik.resetForm();
    setLoading(false);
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
  const setFormikValues = () => {
    let role_id = "";
    if (user.roles && user.roles.length > 0) {
      role_id = user.roles[0].id;
    }
    formik.setValues({ ...user, role_id: role_id });
  }
  useEffect(() => {
    if (visible) {
      setFormikValues()
      getRoles();
    }

  }, [visible])


  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" onClick={closeModal} className="p-button-text p-button-sm" />
        <Button label="Guardar" className="p-button-sm p-button-info" onClick={() => formik.handleSubmit()} autoFocus />
      </div>
    );
  }

  return (
    <Dialog header="Usuario" draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={closeModal}>
      <CustomSpinner state={loading}></CustomSpinner>
      <CustomInput
        label="Nombres"
        name="name"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.name && formik.touched.name}
        errors={formik.errors.name}
      />
      <CustomInput
        label="Apellidos"
        name="surname"
        value={formik.values.surname}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.surname && formik.touched.surname}
        errors={formik.errors.surname}
      />

      <CustomInput
        label="Email"
        name="email"
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.email && formik.touched.email}
        errors={formik.errors.email}
      />

      <CustomInput
        label="Teléfono"
        name="phone"
        value={formik.values.phone}
        onChange={formik.handleChange}
      />

      <CustomDropdown
        label="Rol"
        name="role_id"
        placeholder="Selecciona el Rol"
        options={roles}
        value={formik.values.role_id}
        optionLabel="name"
        optionValue="id"
        onChange={formik.handleChange}
        touchedError={formik.errors.role_id && formik.touched.role_id}
        errors={formik.errors.role_id}
      />

    </Dialog>
  )
}

export default UserEditModal

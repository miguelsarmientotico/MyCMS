import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from 'yup'
import CustomInput from "components/evaluations/admin/forms/CustomInput";
import { getUsersRoles } from "api/FetchData/evaluations/RolesService";
import { useGetCustomSession } from "hooks/useCustomSession";
import CustomDropdown from "components/evaluations/admin/forms/CustomDropdown";

import { Role, User, UserStore } from "types/Users/Users";

interface PropsModalEditUser {
  user: User,
  visible: boolean;
  editData: (id: number, data: UserStore) => void;
  close: () => void;
}
const ModalEditUser = ({ user, visible, editData, close }: PropsModalEditUser) => {
  const [roles, setRoles] = useState<Role[]>([]);
  const session = useGetCustomSession();
  const formik = useFormik({
    initialValues: {
      name: "",
      surname: "",
      phone: "",
      email: "",
      role_id: "",
    },

    validationSchema: Yup.object({
      name: Yup.string().nullable().required("Campo requerido"),
      surname: Yup.string().nullable().required("Campo requerido"),
      email: Yup.string().nullable().required("Campo requerido").email("El correo electrónico debe ser un correo electrónico válido"),
      role_id: Yup.string().required("Seleccione un rol")
    }),
    onSubmit: (valores) => {
      let roles = [valores.role_id];
      let data = { ...valores, roles };
      editData(user.id, data);
    }
  });

  const resetForm = () => {
    formik.resetForm();
  }

  const getRoles = async () => {
    const res = await getUsersRoles(session?.accessToken);
    const payloadLevelData = await res.data;
    setRoles(payloadLevelData.data);
  }


  const setFormikValues = () => {
    console.log("Set Roles", user.roles);
    let role_id:any = "";
    if (user.roles && user.roles.length > 0) {
      role_id = user.roles[0].id;
    }
    console.log(role_id);
    formik.setValues({ ...user, role_id: role_id });
  }
  useEffect(() => {
    if (visible) {
      setFormikValues()
      getRoles();
    } else {
      resetForm();
    }

  }, [visible])


  const renderFooter = () => {
    return (
      <div>
        <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={close} />
        <Button label="Guardar" icon="pi pi-check" className="p-button-text" onClick={() => formik.handleSubmit()} />
      </div>
    );
  }

  return (
    <Dialog header="Editar Usuario" draggable={false} visible={visible} breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw' }} footer={renderFooter} onHide={close}>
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
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.phone && formik.touched.phone}
        errors={formik.errors.phone}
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

export default ModalEditUser

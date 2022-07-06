import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import { useFormik } from 'formik';
import { Dialog } from 'primereact/dialog';
import React, { useEffect } from 'react'
import { LevelEstructure } from 'types/UsefullTypes'
import * as Yup from 'yup'
interface PropsUpdateLevel {
  current: LevelEstructure | undefined;
  updateFunction: (body: any) => Promise<void>;
  close: () => void;
  toast: any;
  visible: boolean;
}

const LevelUpdateModal = ({ current, toast, visible, updateFunction, close }: PropsUpdateLevel) => {
  const formik = useFormik({
    initialValues: {
      name: '',
      order: ''
    }, onSubmit: (values) => {
      updateFunction({ name: formik.values.name, slug: formik.values.order })
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Campo requerido"),
    })
  })

  useEffect(() => {
    if (visible) {
      formik.setValues({
        name: current?.name ? current?.name : '',
        order: current?.slug ? current?.slug : ''
      })
    }
  }, [current])
  const footerContent = () => {
    return (
      <form onSubmit={formik.handleSubmit}>
        <div className='flex justify-end'>
          <button type='submit' className='p-2 border-2 bg-white text-gray-700 rounded-md border-black'>
            Actualizar
          </button>
          <div className='cursor-pointer p-2 bg-red-500 text-white rounded-md' onClick={() => {
            close();
            formik.resetForm();
          }}>Cancelar</div>
        </div>
      </form>
    )
  }

  return (
    <Dialog header={"Actualizar nivel"} visible={visible} footer={footerContent} className="w-w80 md:w-w70 xl:w-w60" onHide={() => {
      close();
      formik.resetForm();
    }}>
      <div>
        <CustomInput
          label="Nombre: "
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          errors={formik.errors.name}
          touchedError={formik.errors.name && formik.touched.name} />
        <div className='w-1/3'>
          <CustomInput
            label="Orden: "
            name="order"
            value={formik.values.order}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            errors={formik.errors.order}
            touchedError={formik.errors.order && formik.touched.order} />
        </div>
      </div>
    </Dialog>
  )
}

export default LevelUpdateModal
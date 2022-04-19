import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import { useFormik } from 'formik';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React, { useEffect, useState } from 'react';
import { GithubPicker } from 'react-color';
import * as Yup from 'yup'
import { SplitButton } from 'primereact/splitbutton';
import ModalEditAction from './actions/ModalEditAction';
import ModalCreateAction from './actions/ModalCreateAction';
import ModalDetailAction from './actions/ModalDetailAction';
import ModalDelete from 'components/elements/modals/ModalDelete';
import CustomColorPicker from 'components/evaluations/admin/forms/CustomColorPicker';


const htmlEditor = 
['Bold', 'Italic', 'Underline',
          'FontName', 'FontSize', 'FontColor', 'BackgroundColor', 'Image',
          '|',
          'Alignments', 'NumberFormatList', 'BulletFormatList',
          'Outdent', 'Indent', '|',
          'CreateTable', '|',
        ]
const ModalEditShape = ({ shape, visible, close, editShape, createAction, actions, deleteAction, editAction }: any) => {

  const empty = {
    title: "",
    description: "",
  }
  const [action, setAction] = useState<any>(empty);
  const [visibleEdit, setVisibleEdit] = useState(false);
  const [visibleCreate, setVisibleCreate] = useState(false);
  const [visibleAction, setVisibleAction] = useState(false);
  const [visibleDelete, setVisibleDelete] = useState(false);
  const formik = useFormik({
    initialValues: {
      id: "",
      item_shape: "",
      color_shape: "B80000",
      tag: "",
      description: "",
      cause_shape: "",
      solution_shape: ""
    },
    validationSchema: Yup.object({
      item_shape: Yup.string().required("Campo Requerido"),
      tag: Yup.string().required("Campo Requerido"),
      description: Yup.string().required("Campo Requerido"),
      cause_shape: Yup.string().required("Campo Requerido"),
      solution_shape: Yup.string().required("Campo Requerido"),
    }),
    onSubmit: (values) => {
      let readyShape = {
        id: formik.values.id,
        color_shape: getColorHex(),
        item_shape: formik.values.item_shape,
        tag: formik.values.tag,
        description: formik.values.description,
        cause_shape: formik.values.cause_shape,
        solution_shape: formik.values.solution_shape,
        name: formik.values.item_shape,
      }
      editShape(readyShape);
    }
  })
  const handleChangeDescription = (text: any) => {
    formik.values.description = text;
  }
  const handleChangeCausas = (text: any) => {
    formik.values.cause_shape = text;
  }
  const handleChangeSolution = (text: any) => {
    formik.values.solution_shape = text;
  }
  const getColorHex = () => {
    let color = formik.values.color_shape;
    if(color && color.indexOf("#") == -1){
      return `#${color}`
    }
    return color;
  }
  const getColorInput = (colorShape:any)=>{
    let color = colorShape;
    if(color && color.indexOf("#") == 0){
      color = color.substring(1);
    }
    return color;
  }

  const resetForm = () => {
    formik.resetForm();
  }
  
  const setFormikValues = () => {
    formik.setValues({
      id: shape?.id,
      item_shape: shape?.item_shape,
      color_shape: getColorInput(shape?.color_shape),
      tag: shape?.tag,
      description: shape?.description,
      cause_shape: shape?.cause_shape,
      solution_shape: shape?.solution_shape
    })
  }
  useEffect(() => {
    if (visible) {
      setFormikValues()

    } else {
      resetForm();
    }

  }, [visible])

  const openEdit = (action: any) => {
    setAction(action);
    setVisibleEdit(true);
  }
  const openDetail = (action: any) => {
    setAction(action);
    setVisibleAction(true);
  }
  const openDelete = (action: any) => {
    setAction(action);
    setVisibleDelete(true);
  }


  const footer = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" className="p-button-text" onClick={close} />
      <Button label="Si" icon="pi pi-check" className="p-button-text" onClick={() => { formik.handleSubmit() }} />
    </React.Fragment>
  );
  return (
    <Dialog
      draggable={false}
      header="Editar"
      visible={visible}
      footer={footer}
      style={{ width: '60vw' }}
      onHide={close}

    >
      <CustomColorPicker name={"color_shape"} label="Seleccione Color de las formas" value={formik.values.color_shape} onChange={formik.handleChange}></CustomColorPicker>
      

     
      
      <CustomInput
        label="Item"
        name="item_shape"
        value={formik.values.item_shape}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.item_shape && formik.touched.item_shape}
        errors={formik.errors.item_shape}
      />
      <CustomInput
        label="Tag"
        name="tag"
        value={formik.values.tag}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touchedError={formik.errors.tag && formik.touched.tag}
        errors={formik.errors.tag}
      />

      <div className='w-full'>
        <CustomTextHtml label="Propósito" onChange={handleChangeDescription} errors={formik.errors.description} value={formik.values.description} items={htmlEditor}></CustomTextHtml>
      </div>
      <div className='w-full'>
        <CustomTextHtml label="Estrategia" onChange={handleChangeCausas} errors={formik.errors.cause_shape} value={formik.values.cause_shape} items={htmlEditor}></CustomTextHtml>
      </div>
      <div className='w-full'>
        <CustomTextHtml label="Control Automático" onChange={handleChangeSolution} errors={formik.errors.solution_shape} value={formik.values.solution_shape} items={htmlEditor}></CustomTextHtml>
      </div>

      <hr className='mt-5 mb-2'>
      </hr>

      <div className=' mb-2'>
     
        <Button label="CREAR ACCIÓN" icon="pi pi-plus" className="p-button-sm p-button-success text-xs " onClick={() => setVisibleCreate(true)} />

      </div>
      <hr className='mb-2'>
      </hr>

 
      {actions?.map((action: any) => {


        const items = [
          {
            label: 'Editar',
            icon: 'pi pi-pencil',
            command: () => {
              openEdit(action);
              //toast.current.show({severity:'success', summary:'Updated', detail:'Data Updated'});
            }
          },
          {
            label: 'Eliminar',
            icon: 'pi pi-trash',
            command: () => {
              openDelete(action);
              //toast.current.show({ severity: 'success', summary: 'Delete', detail: 'Data Deleted' });
            }
          }];
        return <div className='mr-2 mb-2 inline-block'>    <SplitButton label={action?.title} model={items} className="p-button-sm" onClick={() => openDetail(action)}></SplitButton></div>
      })}

      <hr>
      </hr>

      

      <ModalEditAction
        action={action}
        visible={visibleEdit}
        editData={async (id: any, formData: any) => {
          await editAction(id, formData);
          setVisibleEdit(false)
        }
        }
        close={() => setVisibleEdit(false)}
      />

      <ModalCreateAction
        visible={visibleCreate}
        close={() => setVisibleCreate(false)}
        saveData={async (data: any) => {
          await createAction(data)
          setVisibleCreate(false);
        }}
      />
      <ModalDetailAction
        action={action}
        visible={visibleAction}
        close={() => setVisibleAction(false)} >

      </ModalDetailAction>

      <ModalDelete
        item={action}
        itemLabel={'title'}
        deleteData={async () => {
          await deleteAction(action.id);
          setVisibleDelete(false);
        }}
        visible={visibleDelete}
        close={() => setVisibleDelete(false)}
      />

    </Dialog>
  );
}

export default ModalEditShape;
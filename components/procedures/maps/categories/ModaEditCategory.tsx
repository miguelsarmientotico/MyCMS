import { deleteCategory, getCategoriesByMap, getShapesFromMap } from 'api/FetchData/procedures/CategoriesService';
import { HeaderModal } from 'components/elements/modals/ComponentsModal';

import { ConfirmDialog } from 'primereact/confirmdialog'; // To use <ConfirmDialog> tag
import { confirmDialog } from 'primereact/confirmdialog';
import CustomSelect from 'components/evaluations/admin/forms/CustomSelect';
import CustomSelectMultiple from 'components/evaluations/admin/forms/CustomSelectMultiple';
import { useGetCustomSession } from 'hooks/useCustomSession';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React, { useEffect, useState } from 'react'
import { TYPE_VOID_SHAPE } from 'types/ConstantesShape';
import { CategoryShapeUpdate, CategoryStore } from 'types/map/MapCategory';
import * as Yup from 'yup'
import { deleteActionById } from 'api/FetchData/procedures/ActionsService';
import ModalDeleteCategory from './ModalDeleteCategory';

interface PropsModalEditCategory {
  visible: boolean;
  close: () => void;
  edit: (id: number, data: CategoryShapeUpdate) => Promise<any>;
  map: any;
}

const ModalEditCategory = ({ visible, close, edit, map }: PropsModalEditCategory) => {

  const saveData = () => {
    const data = categories.map(item => {
      if (item.id == currentCategory) {
        item.shapes = currentShapesSelected;
      } else {
        item.shapes = item.shapes.filter((shape: any) => {
          return currentShapesSelected.indexOf(shape) == -1
        })
      }
      return item;
    })
    setCategories(data)

  }
  const handleSubmit = async () => {
    if (currentCategory) {
      let readyShape = {
        category_id: currentCategory,
        shapes_ids: currentShapesSelected,
      }
      setErrorCategory("");
      //  edit(1, readyShape);
      console.log("Editar ", readyShape);

      if (currentShapesSelected.length > 0) {
        const responseOk = await edit(currentCategory, readyShape);
        if (responseOk) {
          saveData();
        }
      }
      else {
        confirmCategoryDelete();
      }


    } else if (!currentCategory) {
      setErrorCategory("Campo requerido");
    }
  }
  const session = useGetCustomSession();
  const [categories, setCategories] = useState<any[]>([]);
  const [shapes, setShapes] = useState<any>([]);


  const [currentCategory, setCurrentCategory] = useState<any>();
  const [currentShapesSelected, setCurrentShapesSelected] = useState<any[]>([]);


  const [errorCategory, setErrorCategory] = useState("");
  const [visibleDelete, setVisibleDelete] = useState(false);


  const setValues = async () => {
    const getCategories = getCategoriesByMap(map?.id, session?.accessToken);
    const getShapes = getShapesFromMap(map?.id, session?.accessToken);
    let [{ categories }, shapes] = await Promise.all([getCategories, getShapes]);

    categories = categories.map((category: any) => {
      category.shapes = category.shapes.map((item: any) => item.id);
      return category;
    })

    setCategories(categories);
    setShapes(shapes);
  }


  useEffect(() => {
    if (visible) {
      resetForm();
      setValues();
    }

  }, [visible]);

  useEffect(() => {
    console.log("Categorias:", categories);

  }, [categories]);


  const resetForm = () => {
    setShapes([]);
    setCategories([]);
    setCurrentCategory("");
    setCurrentShapesSelected([]);
    setErrorCategory("");
  }
  const removeCategory = () => {
    deleteCategory(currentCategory, session?.accessToken);
    let data = categories.filter((category: any) => category.id != currentCategory);
    setCategories(data);
    setCurrentCategory(null);
  }

  const removeCategories = (categories:any) => {
    Promise.all(categories.map(async (category: any) => {
      return deleteCategory(category.id, session?.accessToken);
    })).then(data => {
      console.log(data);
    });
    close();
  }

  const confirmCategoryDelete = () => {
    confirmDialog({
      message: 'Esta categoria  se eliminara. ¿Estas seguro que deseas continuar?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel:"Si",
      rejectLabel:"No",
      accept: () => {
        removeCategory();
      },
      reject: () => { }
    });
  }

  const closeModal = ()=>{
    let data = categories.filter((category: any) => category.shapes.length == 0);
    if(data.length > 0) {
      setVisibleDelete(true);
    }
    else { close()}
  }
  const footer = (
    <React.Fragment>
      <Button label="Cancelar" icon="pi pi-times" className="p-button-text" onClick={() => {
        closeModal();
      }} />
      <Button label="Guardar" icon="pi pi-save" className="" onClick={() => { handleSubmit() }} />

    </React.Fragment>
  );

  const handleChangeCategory = (selectObject: any) => {
    if (selectObject) {
      setErrorCategory("");
    }
    setCurrentCategory(selectObject.value);
    setCurrentShapesSelected(selectObject.shapes);
  }

  const handleChangeShape = (values: any) => {
    setCurrentShapesSelected(values);
  }


  return (
    <div>
      <Dialog draggable={false} header={"Editar Categorias"} visible={visible} footer={footer}
        breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw', minHeight: "32rem" }} onHide={closeModal}>

        <div className='text-sm text-pantone-325 font-semibold uppercase'><span className=''>Plano:</span> {map?.title}</div>
        <div>
          <CustomSelect
            label='Seleccionar Categoria'
            options={categories}
            optionLabel={"name"}
            optionValue="id"
            onChange={handleChangeCategory}
            value={currentCategory}
            maxMenuHeight={150}
          />
          {errorCategory && <small className="p-error p-d-block">{errorCategory}</small>}
        </div>

        <div>
          {currentCategory && <CustomSelectMultiple
            label='Seleccionar Shapes'
            options={shapes}
            optionLabel={"item_shape"}
            optionValue="id"
            onChange={handleChangeShape}
            values={currentShapesSelected}
            maxMenuHeight={150}

          />}
        </div>
        <ModalDeleteCategory
          itemLabel='name'
          visible={visibleDelete}
          close={() => setVisibleDelete(false)}
          items={categories.filter((category: any) => category.shapes.length == 0)}
          deleteSelectedData={removeCategories}
        />







      </Dialog>
    </div>
  )
}

export default ModalEditCategory
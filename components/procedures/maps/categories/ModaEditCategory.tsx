import { deleteCategory, getCategoriesByMap, getShapesFromMap } from 'api/FetchData/procedures/CategoriesService';
import { confirmDialog } from 'primereact/confirmdialog';
import CustomSelect from 'components/evaluations/admin/forms/CustomSelect';
import CustomSelectMultiple from 'components/evaluations/admin/forms/CustomSelectMultiple';
import { useGetCustomSession } from 'hooks/useCustomSession';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React, { useEffect, useState } from 'react'
import { CategoryShapeUpdate } from 'types/map/MapCategory';
import ModalDeleteCategory from './ModalDeleteCategory';

interface PropsModalEditCategory {
  visible: boolean;
  close: () => void;
  edit: (id: number, data: CategoryShapeUpdate) => Promise<any>;
  map: any;
}

const ModalEditCategory = ({ visible, close, edit, map }: PropsModalEditCategory) => {

  const session = useGetCustomSession();
  const [categories, setCategories] = useState<any[]>([]);
  const [shapes, setShapes] = useState<any>([]);
  const [currentCategoryId, setCurrentCategoryId] = useState<any>();
  const [currentShapesIds, setCurrentShapesIds] = useState<any[]>([]);
  const [errorCategory, setErrorCategory] = useState("");
  const [visibleDelete, setVisibleDelete] = useState(false);


  const saveLocalData = () => {
    const data = categories.map(item => {
      if (item.id == currentCategoryId) {
        item.shapes = currentShapesIds;
      } else {
        item.shapes = item.shapes.filter((shape: any) => {
          return currentShapesIds.indexOf(shape) == -1
        })
      }
      return item;
    })
    setCategories(data)

  }

  const isFormValid = () => {
    let valid = true;
    if (currentCategoryId) {
      setErrorCategory("")
    } else {
      valid = false;
      setErrorCategory("Campo requerido");
    }
    return valid;
  }

  const handleSubmit = async () => {
    if (isFormValid()) {
      let readyShape = {
        category_id: currentCategoryId,
        shapes_ids: currentShapesIds,
      }
      if (currentShapesIds.length > 0) {
        const responseOk = await edit(currentCategoryId, readyShape);
        if (responseOk) {
          saveLocalData();
        }
      }
      else {
        confirmCategoryDelete();
      }
    }
  }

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

  const resetForm = () => {
    setShapes([]);
    setCategories([]);
    setCurrentCategoryId("");
    setCurrentShapesIds([]);
    setErrorCategory("");
    setVisibleDelete(false);
  }

  const removeCategory = () => {
    deleteCategory(currentCategoryId, session?.accessToken); // Elimina en la BD
    let data = categories.filter((category: any) => category.id != currentCategoryId); // Elimina en la data Local
    setCategories(data);
    setCurrentCategoryId(null);
  }

  const removeCategories = (categories: any) => {
    Promise.all(categories.map((category: any) => {
      return deleteCategory(category.id, session?.accessToken);
    })).then(data => {
      console.log(data);
    });
    setVisibleDelete(false);
    close();
  }

  const confirmCategoryDelete = () => {
    confirmDialog({
      message: 'Esta categoría  se eliminara. ¿Estas seguro que deseas continuar?',
      header: 'Confirmación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: "Si",
      rejectLabel: "No",
      accept: () => {
        removeCategory();
      },
      reject: () => { }
    });
  }

  const closeModal = () => {
    let categoriesWithoutItems = categories.filter((category: any) => category.shapes.length == 0);
    if (categoriesWithoutItems.length > 0) {
      setVisibleDelete(true);
    }
    else { close() }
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
    setCurrentCategoryId(selectObject.value);
    setCurrentShapesIds(selectObject.shapes);
  }

  const handleChangeShape = (values: any) => {
    setCurrentShapesIds(values);
  }

  return (
    <div>
      <Dialog draggable={false} header={"Editar Categorías"} visible={visible} footer={footer}
        breakpoints={{ '960px': '75vw', '640px': '90vw' }} style={{ width: '50vw', minHeight: "32rem" }} onHide={closeModal}>

        <div className='text-sm text-pantone-325 font-semibold uppercase'><span className=''>Plano:</span> {map?.title}</div>
        <div>
          <CustomSelect
            label='Seleccionar Categoria'
            options={categories}
            optionLabel={"name"}
            optionValue="id"
            onChange={handleChangeCategory}
            value={currentCategoryId}
            maxMenuHeight={150}
          />
          {errorCategory && <small className="p-error p-d-block">{errorCategory}</small>}
        </div>

        <div>
          {currentCategoryId && <CustomSelectMultiple
            label='Seleccionar Items'
            options={shapes}
            optionLabel={"item_shape"}
            optionValue="id"
            onChange={handleChangeShape}
            values={currentShapesIds}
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
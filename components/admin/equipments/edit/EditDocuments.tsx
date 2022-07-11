import React, { useState, DragEvent, useRef, useEffect } from 'react'

import { useFormik } from 'formik';
import DropZone from './DropZone';
import { getEquipoAndDetailsFiles, updateEquipoDocuments, updateEquipoInteractivo } from 'api/FetchData/rest/InteractivosFetch';
import { Toast } from 'primereact/toast';
import router from 'next/router';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import * as Yup from 'yup'
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import CustomInputImageEdit from 'components/evaluations/admin/forms/CustomInputImageEdit';
import { IMAGE_GIFT } from 'components/evaluations/admin/forms/CustomInputImage';
import { Button } from 'primereact/button';
import { HTML_EDITOR_EQUIPMENT } from 'types/ConstantesShape';
import { LEVEL_ROOT_ID } from 'types/Constantes';
import useCustomSession from 'hooks/useCustomSession';
import { getLevel } from 'api/FetchData/levelfile/LevelFilesService';
import { getDocumentsSearch, getFilesById } from 'api/FetchData/rest/FilesFetch';
import { ChevronRightIcon } from '@heroicons/react/outline';
import CustomPDFViewer from 'components/utils/CustomPDFViewer';
import { CustomButtonShow } from 'components/elements/buttons/CustomButtonActionsBody';
import { Card } from 'primereact/card';
import CustomSpinner from 'components/evaluations/admin/utilities/CustomSpinner';
import BreadCrumb, { EnumType, Item } from '../utilities/BreadCrumb';
import DocumentsSelect, { FileDocument } from '../utilities/DocumentsSelect';
import Levels from '../utilities/Levels';
import Files from '../utilities/Files';
import NavigationDocuments from '../utilities/NavigationDocuments';
import CustomInputSearch from 'components/evaluations/admin/forms/CustomInputSearch';
import FilesSearch from '../utilities/FilesSearch';
import SearchDocuments from '../utilities/SearchDocuments';
interface PropsEditDocuments {
  equipment: any;
}


const stateInicial: Item = {
  label: "Inicio",
  id: LEVEL_ROOT_ID,
  type: EnumType.LEVEL
}
const EditDocuments = ({ equipment }: PropsEditDocuments) => {

  const toast = useRef<any>(null);
  const [currentFile, setCurrentFile] = useState(stateInicial);
  const [data, setData] = useState<any>({});
  const { session } = useCustomSession("*login");
  const [bread, setBread] = useState([stateInicial])
  const [loadingDocuments, setLoadingDocuments] = useState(false);
  const [currentDocuments, setCurrentDocuments] = useState<FileDocument[]>([]);

  const [loading, setStateLoading] = useState(false);

  const [loadingSearch, setLoadingSearch] = useState(false);
  const [search, setSearch] = useState("");

  const [filesSearch, setFilesSearch] = useState<any[]>([]);

  const initLoading = () => {
    setLoadingDocuments(true);
  }
  const finishLoading = () => {
    setLoadingDocuments(false);
  }
  const getLevelDocuments = async (id: any) => {
    initLoading()
    const resp = await getLevel(id, session?.accessToken).finally(finishLoading);
    const payload = resp.data;
    setData(payload.data[0]);
  }

  const getFileDocuments = async (id: any) => {
    initLoading()
    const resp = await getFilesById(id, session?.accessToken).finally(finishLoading);
    const payload = resp.data;
    setData(payload.data[0]);
  }

  const getCurrentDocuments = () => {
    const id = equipment?.id;
    getEquipoAndDetailsFiles(id, session?.accessToken).then((documents) => {
      console.log("Documentos", documents);
      setCurrentDocuments(documents);
    });
  }
  const getData = () => {
    const { type, id } = currentFile
    switch (type) {
      case EnumType.LEVEL:
        getLevelDocuments(id);
        break;
      case EnumType.FILE:
        getFileDocuments(id);
        break
      default:

    }
  }

  useEffect(() => {
    getData();
  }, [currentFile]);

  useEffect(() => {
    getCurrentDocuments();
  }, [])

  const navigation = (data: Item) => {
    setCurrentFile(data);
    let newBread = bread.concat(data);
    setBread(newBread);
  }

  const navigationBread = (index: number) => {
    if (index < bread.length) {
      const newBread = bread.slice(0, index + 1);
      setBread(newBread);
      setCurrentFile(bread[index]);
    }
  }

  const removeDocument = (id: any) => {
    const data = currentDocuments.filter((item) => item.id != id);
    setCurrentDocuments(data);
  }

  const addDocument = (document: any) => {

    if (!isPresentDocument(document.id)) {
      let documents = currentDocuments.concat(document);
      setCurrentDocuments(documents);
    }

  }
  const isPresentDocument = (id: any) => {
    let index = currentDocuments.findIndex(item => item.id == id);
    return index == -1 ? false : true;
  }

  const saveDocuments = () => {

    let idsDocuments = currentDocuments.map((item) => item.id);
    const body = {
      equipments: idsDocuments,
    };

    setStateLoading(true);
    updateEquipoDocuments(equipment.id, body, session?.accessToken).then(() => {
      toast.current.show({ severity: 'success', summary: 'Operación Completada', detail: 'Se Actualizo Correctamente', life: 3000 });
    }).catch(errorResponse).finally(() => {
      setStateLoading(false)
    })

  }
  const errorResponse = (message: any) => {
    toast.current.show({ severity: 'error', summary: 'Error', detail: message, life: 2000 });
  };


  const cancelar = () => {
    getCurrentDocuments();
  }

  const searchDocuments = async (search: string) => {
    setLoadingSearch(true)
    const files = await getDocumentsSearch(search, session?.accessToken).finally(() => { setLoadingSearch(false) });
    setFilesSearch(files);

  }
  const handleSearch = (value: string) => {
    setSearch(value);
    if (value) {
      searchDocuments(value);
    } else {
      setFilesSearch([]);
    }

  }



  return (

    <div>
      <Toast ref={toast} position="top-right" />
      <CustomSpinner state={loading} />

      <DocumentsSelect
        title={"Documentos Asociados"}
        documents={currentDocuments}
        remove={removeDocument} />

      <NavigationDocuments
        data={data}
        addDocument={addDocument}
        isSelectDocument={isPresentDocument}
        loading={loadingDocuments}
        navigation={navigation}
      >
        <BreadCrumb items={bread} navigation={navigationBread} />
      </NavigationDocuments>

      <div>

      </div>
      <SearchDocuments 
        files={filesSearch}
        loading={loadingSearch}
        search={search}
        onSubmit={handleSearch}
        addDocument={addDocument}
        isSelectDocument={isPresentDocument}
      />
  

      <div className='flex justify-end space-x-4 mt-10'>
        <Button label="ACTUALIZAR" icon="pi pi-check"
          className="p-button-outlined p-button-success p-button-sm" onClick={saveDocuments} />

        <Button label="CANCELAR" icon="pi pi-times"
          className="p-button-outlined p-button-danger p-button-sm" onClick={cancelar} />
      </div>
    </div>
  )
}

export default EditDocuments

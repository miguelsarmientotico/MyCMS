import { formToFormData } from 'api/FetchData/Utils';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import ContainerMapButtons from 'components/elements/utils/maps/ContainerMapButtons';
import ButtonAddonDelete from 'components/evaluations/admin/forms/ButtonAddonDelete';
import CustomInput from 'components/evaluations/admin/forms/CustomInput';
import CustomInputImage from 'components/evaluations/admin/forms/CustomInputImage';
import CustomInputImageEdit from 'components/evaluations/admin/forms/CustomInputImageEdit';
import CustomTextHtml from 'components/evaluations/admin/forms/CustomTextHtml';
import { useFormik } from 'formik';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { MenuItem } from 'primereact/menuitem';
import { SplitButton } from 'primereact/splitbutton';
import React, { useEffect, useState } from 'react';
import { GithubPicker } from 'react-color';
import * as Yup from 'yup'

interface PropsActionButtonLazo {
  actions: MenuItem[];
  load: boolean
}
const ActionsButtonLazo = ({ actions, load }: PropsActionButtonLazo) => {

  return <ContainerMapButtons load={load}>
    <div className="fixed top-button right-5 z-100" >
      <div id="acciones-plano-button" className='rounded-lg shadow-navbtn hover:shadow-navbtn-focus transition duration-200 cursor-pointer'>
        <SplitButton label={"Acciones"} model={actions} className="p-button-sm " ></SplitButton>
      </div>
    </div>
  </ContainerMapButtons>
  /*
  return (<div>
    <div className="fixed top-2 left-4 z-100" >
      <CustomButtonBack></CustomButtonBack>
    </div>
 
  </div>
  );*/
}

export default ActionsButtonLazo;
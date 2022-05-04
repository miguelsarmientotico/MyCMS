import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { CustomLoadMap } from 'components/evaluations/admin/utilities/CustomSpinner';
import { Dropdown } from 'primereact/dropdown';
import React, { Children } from 'react';
import { MapMode } from 'types/ConstantesShape';


interface PropsContainerMapButtons {
  load: boolean;
  children?:any;
}


const ContainerMapButtons = ({ load, children }: PropsContainerMapButtons) => {
  return (
    <div>
      <div className='relative ' style={{ zIndex: 1100 }}>
        <div className="fixed top-2 left-4" >
          <CustomButtonBack></CustomButtonBack>
        </div>
        {children}
      </div>
      <CustomLoadMap load={load} />
    </div>

  );
}

export default ContainerMapButtons;
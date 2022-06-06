import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { CustomLoadMap } from 'components/evaluations/admin/utilities/CustomSpinner';
import { Dropdown } from 'primereact/dropdown';
import React from 'react';
import { MapMode } from 'types/ConstantesShape';


interface PropsActionButtonLazo {
  load: boolean;
  children?: any;
}

const LoadMapBack = ({ load, children }: PropsActionButtonLazo) => {
  return (
    <div> <CustomLoadMap load={load} />
      <div className='relative ' style={{ zIndex: 1100 }}>
        <div className="fixed top-2 left-4" >
          <CustomButtonBack></CustomButtonBack>
        </div>
        {children}
      </div>
    </div>
  );
}

export default React.memo(LoadMapBack);
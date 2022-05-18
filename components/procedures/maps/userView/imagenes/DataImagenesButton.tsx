import { getMapById } from 'api/FetchData/procedures/MapService';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import useCustomSession, { useGetCustomSession } from 'hooks/useCustomSession';
import { Dropdown } from 'primereact/dropdown';
import React, { useEffect, useState } from 'react';
import { MapMode } from 'types/ConstantesShape';
import { MapImage } from 'types/map/Map';
import ModalImages from './ModalImages';


interface PropsDataImagenesButton {
  map: any;
}

const DataImagenesButton = ({ map }: PropsDataImagenesButton) => {
  const [visible, setVisible] = useState(false);


  const ButtonInfo = () => {
    if (map?.attachments_count > 0) {
      return (
        <div className='relative' style={{ zIndex: 1000 }}>
          <div className='fixed bottom-2 flex justify-center text-xs w-full'>
            <div className='bg-var2-pantone-inco rounded-lg shadow-navbtn hover:shadow-navbtn-focus transition duration-200 cursor-pointer' onClick={() => setVisible(true)}>
              <i className='pi pi-info-circle  text-white p-2' style={{ fontSize: "24px" }}></i>
            </div>
          </div>
        </div>
      )
    }
    return null;


  }
  return (
    <div>

      {<ButtonInfo />}
      <ModalImages
        visible={visible}
        close={() => setVisible(false)}
        map={map}
      />
    </div>
  )

}

export default DataImagenesButton;

import { CustomButtonShowLink } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';


interface PropsActionButtonLazo {

}
const ActionsButtonAlarma = ({ }: PropsActionButtonLazo) => {

  const route = useRouter();
  return (<div>
    <div className="fixed top-2 left-4 z-100" >
      <CustomButtonBack></CustomButtonBack>
    </div>

  </div>

  );
}

export default ActionsButtonAlarma;
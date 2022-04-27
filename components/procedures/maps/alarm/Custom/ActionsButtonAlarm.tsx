
import { CustomButtonShowLink } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';



const ActionsButtonAlarm = () => {

  const route = useRouter();
  return (
    <div className="fixed top-2 left-4 z-100" >
      <CustomButtonBack></CustomButtonBack>
    </div>
  );
}

export default ActionsButtonAlarm;
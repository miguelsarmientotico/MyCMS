
import { CustomButtonShowLink } from 'components/elements/buttons/CustomButtonActionsBody';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';


interface PropsActionButtonLazo {

}
const ActionsButtonEnclavamiento = ({ }: PropsActionButtonLazo) => {

  const route = useRouter();
  return (<div>
    <div className="fixed top-2 left-4 z-100" >
      <CustomButtonBack></CustomButtonBack>
    </div>
    <div className="fixed top-button left-5 z-100" >
      <CustomButtonShowLink
        href={{ pathname: "enclavamiento/childs", query: { map: route.query.map } }}
        label="Formas Relacionadas"
      ></CustomButtonShowLink>
    </div>
  </div>

  );
}

export default ActionsButtonEnclavamiento;

import { CustomButtonShowLink } from 'components/elements/buttons/CustomButtonActionsBody';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';


interface PropsActionButtonLazo {

}
const ActionsButtonEnclavamiento = ({ }: PropsActionButtonLazo) => {

  const route = useRouter();
  return (
    <div className="fixed top-5 left-5 z-100" >

      <CustomButtonShowLink
        href={{ pathname: "enclavamiento/childs", query: { map: route.query.map } }}
        label="Rellenar hijos"
      ></CustomButtonShowLink>

    </div>
  );
}

export default ActionsButtonEnclavamiento;
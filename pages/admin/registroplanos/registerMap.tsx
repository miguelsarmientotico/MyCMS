import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import TableMap from '../../../components/elements/tables/tableMap';

function RegisterMap() {
  return (
      <TableMap/>
  );
}

RegisterMap.layout = MainMenu;

export default RegisterMap;

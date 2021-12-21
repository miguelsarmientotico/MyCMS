import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import TableMapType from '../../../components/elements/tables/tableMapType';

function RegisterMapType() {
  return (
      <TableMapType/>
  );
}

RegisterMapType.layout = MainMenu;

export default RegisterMapType;

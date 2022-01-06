import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import TableAction from '../../../components/elements/tables/tableAction';

function RegisterAction() {
  return (
      <TableAction/>
  );
}

RegisterAction.layout = MainMenu;

export default RegisterAction;

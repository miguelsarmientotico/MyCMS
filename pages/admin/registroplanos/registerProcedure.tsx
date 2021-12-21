import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import TableProcedure from '../../../components/elements/tables/tableProcedure';

function RegisterProcedure() {
  return (
      <TableProcedure/>
  );
}

RegisterProcedure.layout = MainMenu;

export default RegisterProcedure;

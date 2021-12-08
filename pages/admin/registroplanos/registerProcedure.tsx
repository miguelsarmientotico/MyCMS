import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import AddProcedure from '../../../components/elements/forms/addProcedure';

function RegisterProcedure() {
  return (
      <AddProcedure/>
  );
}

RegisterProcedure.layout = MainMenu;

export default RegisterProcedure;

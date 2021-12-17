import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import TableCategory from '../../../components/elements/tables/tableCategory';

function RegisterCategory() {
  return (
      <TableCategory/>
  );
}

RegisterCategory.layout = MainMenu;

export default RegisterCategory;

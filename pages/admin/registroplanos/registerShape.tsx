import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import TableShape from '../../../components/elements/tables/tableShape';

function RegisterShape() {
  return (
      <TableShape/>
  );
}

RegisterShape.layout = MainMenu;

export default RegisterShape;

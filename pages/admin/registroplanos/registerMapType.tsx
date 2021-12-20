import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import AddMapType from '../../../components/elements/forms/addMapType';

function RegisterMapType() {
  return (
      <AddMapType/>
  );
}

RegisterMapType.layout = MainMenu;

export default RegisterMapType;

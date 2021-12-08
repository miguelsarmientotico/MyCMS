import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import AddMap from '../../../components/elements/forms/addMap';

function RegisterMap() {
  return (
      <AddMap/>
  );
}

RegisterMap.layout = MainMenu;

export default RegisterMap;

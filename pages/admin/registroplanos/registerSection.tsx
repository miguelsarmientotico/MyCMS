import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import RegisterMenu from '../../../components/layouts/menus/registerMenu';

function FileSection() {
  return (
      <RegisterMenu/>
  );
}

FileSection.layout = MainMenu;

export default FileSection;

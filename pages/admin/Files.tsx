import React from 'react';
// layout for page
import MainMenu from '../../components/layouts/menus/mainMenu';
import SectionMenu from '../../components/layouts/menus/sectionMenu';

function Files() {

  return (
    <>
      <SectionMenu />
    </>
  );
}

Files.layout = MainMenu;

export default Files;

import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import TableSection from '../../../components/elements/tables/tableSection';

function FileSection() {
  return (
      <TableSection/>
  );
}

FileSection.layout = MainMenu;

export default FileSection;

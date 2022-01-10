import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import SectionMenu from '../../../components/layouts/menus/sectionMenu';
import ImageMenu from '../../../components/layouts/menus/imageMenu';
import IconMenu from '../../../components/layouts/menus/iconMenu';

function FileSection() {
  return (
      <IconMenu/>
  );
}

FileSection.key=3;
FileSection.layout = MainMenu;

export default FileSection;

import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import SectionMenu from '../../../components/layouts/menus/sectionMenu';
import ImageMenu from '../../../components/layouts/menus/imageMenu';

function FileSection() {
  return (
      <ImageMenu/>
  );
}

FileSection.key=2;
FileSection.layout = MainMenu;

export default FileSection;

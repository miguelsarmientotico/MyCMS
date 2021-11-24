import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import SectionMenu from '../../../components/layouts/menus/sectionMenu';
import OptionMenu from '../../../components/layouts/menus/optionMenu';
import ViewFilesMenu from '../../../components/layouts/menus/viewFilesMenu';

function FileSection() {
  return (
    <SectionMenu>
      <OptionMenu/>
    </SectionMenu>
  );
}

FileSection.layout = MainMenu;

export default FileSection;

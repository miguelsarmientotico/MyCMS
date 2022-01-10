import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import SectionMenu from '../../../components/layouts/menus/sectionMenu';
import OptionMenu from '../../../components/layouts/menus/optionMenu';
import ViewFilesMenu from '../../../components/layouts/menus/viewFilesMenu';

function FileSection() {
  return (
    <OptionMenu/>
  );
}
FileSection.key=1;
FileSection.layout = MainMenu;

export default FileSection;

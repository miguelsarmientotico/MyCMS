import React from 'react';
// layout for page
import MainMenu from '../../../components/layouts/menus/mainMenu';
import SectionMenu from '../../../components/layouts/menus/sectionMenu';
import PIDSMenu from '../../../components/layouts/menus/pidsMenu';

function PIDSSection() {
  return (
      <PIDSMenu/>
  );
}

PIDSSection.key=2;
PIDSSection.layout = MainMenu;

export default PIDSSection;

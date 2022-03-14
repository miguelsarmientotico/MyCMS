import React from 'react';
// layout for page
import MainMenu from 'components/layouts/menus/mainMenu';
import Dashboard from 'components/layouts/dashboards/DashboardInitialList';

function DashboardSection() {
  return (
    <Dashboard/>
  );
}
DashboardSection.key=1;
DashboardSection.layout = MainMenu;

export default DashboardSection;

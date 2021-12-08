import React from 'react';
import { TabView, TabPanel } from 'primereact/tabview';
import AddAlarma from "components/elements/forms/addAlarma";
import AddEnclavamientos from "components/elements/forms/addEnclavamientos";
import AddLazosControl from "components/elements/forms/addLazosControl";

const RegisterMenu = () => {
  return (
    <div className="flex flex-col flex-grow min-h-full bg-300-red">
      <div className="h-full min-h-full bg-green-300 tabview-demo">
        <div className="h-full overflow-y-auto bg-blue-300 card">
          <TabView className="min-h-full overflow-y-auto bg-white">
            <TabPanel header="Alarmas">
              <AddAlarma/>
            </TabPanel>
            <TabPanel header="Enclavamientos">
              <AddEnclavamientos/>
            </TabPanel>
            <TabPanel header="Lazos de Control">
              <AddLazosControl/>
            </TabPanel>
          </TabView>
        </div>
      </div>
    </div>
  );
}

export default RegisterMenu;

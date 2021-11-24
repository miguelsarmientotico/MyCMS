import React from 'react';
// layout for page
import adminLayout from '../../layouts/adminLayout';
declare module "primereact/dialog";
import {Dialog} from 'primereact/dialog';
import {Button} from 'primereact/button';

function AddNivel() {
  const [viewDialog, setViewDialog] = React.useState<boolean>(false)
  const [visible, setVisible] = React.useState(false);
  const [nestedVisible, setNestedVisible] = React.useState(false);
  return (
    <div className="w-full h-full bg-gray-200">
      <Button
        label="Show"
        icon="pi pi-external-link"
        onClick={() => setVisible(true)}
      />
      <Dialog
        header="Header"
        visible={visible}
        style={{ width: "50vw" }}
        position="left"
        onHide={() => setVisible(false)}
      >
        <Button
          label="Show nested"
          icon="pi pi-external-link"
          onClick={() => setNestedVisible(true)}
        />
      </Dialog>
      <Dialog
        header="Header nested"
        visible={nestedVisible}
        style={{ width: "50vw" }}
        position="right"
        onHide={() => setNestedVisible(false)}
        closeOnEscape={false}
        className="absolute"
      >
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in
          reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
          culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </Dialog>
    </div>
  );
}

AddNivel.layout = adminLayout;

export default AddNivel;

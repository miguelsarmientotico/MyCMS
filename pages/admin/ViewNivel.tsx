import React from 'react';
// layout for page
import adminLayout from '../../layouts/adminLayout';
import VideoPlay from '../../components/elements/videos/VideoPlay'
import Dialog from '../../components/elements/dialogs/Dialog'

function AddNivel() {
  const [dialogState, setDialogState] = React.useState<boolean>(true);
  const dialogClose = () => {
    setDialogState(false);
  }

  return (
    <>
      <Dialog open={dialogState} onClose={dialogClose}>
      </Dialog>
    </>
  );
}

AddNivel.layout = adminLayout;

export default AddNivel;

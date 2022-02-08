

const ButtonAddonDelete = ({onClick}:any) => {

  return (
    <div className="grid place-content-center px-3.5  bg-custom-danger" onClick={onClick}>
      <i className="pi pi-times" />
    </div>
  )
}

export default ButtonAddonDelete;

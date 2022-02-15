

const ButtonAddonCircle = ({onClick}:any) => {

  return (
    <div className="grid place-content-center px-3.5  bg-custom-secondary" onClick={onClick}>
      <i className="pi pi-circle" />
    </div>
  )
}

export default ButtonAddonCircle;

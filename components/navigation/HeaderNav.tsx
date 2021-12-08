import React from 'react'

const HeaderNav = ({ nombre }: any) => {
  return (
    <React.Fragment>
      <div className="flex w-full">
        <i className="pi pi-send text-white" />
        <span className="text-white pl-1">
          {nombre}
        </span>
      </div>
    </React.Fragment>
  )
}

export default HeaderNav

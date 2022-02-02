
import { useRouter } from 'next/router'
import React from 'react'

const HeaderNav = ({ nombre, nivel, id, amount }: any) => {
  const router = useRouter();
  const goToPage = (route: any) => { router.push({ pathname: `/${route}`, query: { id: id } }) }
  return (
    <React.Fragment>
      <div className="flex w-full">
        <i className="pi pi-send text-white" />
        <span className="text-white pl-1">
          {nombre}
        </span>
        {amount > 0 && <div className='flex ml-2 shadow-navbtn rounded-full w-6 h-6 text-white bg-yellow-inco items-center justify-center'>{amount}</div>}
        <div className='flex justify-end ml-6'>
          <button className='text-white hover:shadow-side-level-link' onClick={() => {
            if (nivel == 0)
              goToPage('especifico')
            else if (nivel == 1)
              goToPage('general')
          }}>
            <i className='pi pi-external-link p-1 rounded-xl' />
          </button>
        </div>
      </div>
    </React.Fragment>
  )
}

export default HeaderNav

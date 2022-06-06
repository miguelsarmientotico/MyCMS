import React, { useEffect, useState } from 'react'
import PageWithLayoutType from '../../../types/pageWithLayout';
import MenuBar from '../../../layouts/interactivos/MenuBar';
import dynamic from 'next/dynamic'
import MenuBar2 from 'layouts/interactivos/MenuBar2';

type MenuItemsNavbar = {
  id?: any,
  label: string,
  icon?: string,
  items: MenuItemsNavbar[] | null,
  command?: Function,
  style?: any,
  className?: any
}

const DynamicComponentWithNoSSR = dynamic(
  () => import('components/procedures/maps/userView/alarm/CanvasMap'),
  { ssr: false }
)

const Alarma: React.FunctionComponent = () => {
  
  return (
    <div>
      <DynamicComponentWithNoSSR />
    </div>
  )
}
(Alarma as PageWithLayoutType).layout = MenuBar2;
export default Alarma
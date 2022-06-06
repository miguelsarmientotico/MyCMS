import React, { useEffect, useState } from 'react'
import PageWithLayoutType from '../../../types/pageWithLayout';
import MenuBar from '../../../layouts/interactivos/MenuBar';
import dynamic from 'next/dynamic'
import MenuBar2 from 'layouts/interactivos/MenuBar2';
const DynamicComponentWithNoSSR = dynamic(
  () => import('components/procedures/maps/userView/lazo/CanvasMap'),
  { ssr: false }
)

const LazosControl: React.FunctionComponent = () => {

  return (
    <div>
      <DynamicComponentWithNoSSR />
    </div>
  )
}
(LazosControl as PageWithLayoutType).layout = MenuBar2;
export default LazosControl
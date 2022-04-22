import React from 'react'
import PageWithLayoutType from '../../../types/pageWithLayout';
import MainLayout from '../../../layouts/mainLayout';
import dynamic from 'next/dynamic'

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
(Alarma as PageWithLayoutType).layout = MainLayout;
export default Alarma
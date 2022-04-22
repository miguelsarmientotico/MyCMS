import React from 'react'
import PageWithLayoutType from '../../../types/pageWithLayout';
import MainLayout from '../../../layouts/mainLayout';
import dynamic from 'next/dynamic'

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
(LazosControl as PageWithLayoutType).layout = MainLayout;
export default LazosControl
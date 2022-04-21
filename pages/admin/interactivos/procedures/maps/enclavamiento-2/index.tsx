import React from 'react'
import PageWithLayoutType from '../../../../../../types/pageWithLayout';
import MainLayout from '../../../../../../layouts/mainLayout';
import dynamic from 'next/dynamic'

const DynamicComponentWithNoSSR = dynamic(
  () => import('components/procedures/maps/enclavamientos-2/planeEnclavamiento'),
  { ssr: false }
)

const index: React.FunctionComponent = () => {
  return (
    <div>
      <DynamicComponentWithNoSSR />
    </div>
  )
}

(index as PageWithLayoutType).layout = MainLayout;
export default index
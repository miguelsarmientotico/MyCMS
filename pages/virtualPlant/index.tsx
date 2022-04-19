import React from 'react'
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import dynamic from 'next/dynamic'

const DynamicComponentWithNoSSR = dynamic(
  () => import('../../components/plantasvirtuales/Map/MapVirtual'),
  { ssr: false }
)

const VirtualPlant: React.FunctionComponent = () => {
  return (
    <div><DynamicComponentWithNoSSR /></div>
  )
}
(VirtualPlant as PageWithLayoutType).layout = MainLayout;
export default VirtualPlant
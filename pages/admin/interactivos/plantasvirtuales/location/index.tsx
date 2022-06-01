import React from 'react'
import PageWithLayoutType from '../../../../../types/pageWithLayout';
import MainLayout from '../../../../../layouts/mainLayout';
import dynamic from 'next/dynamic'
import { useRouter } from 'next/router';
import { CustomButtonBack } from 'components/elements/buttons/CustomButtons';

const DynamicComponentWithNoSSR = dynamic(
  () => import('components/admin/plantasvirtuales/Location/MapVirtualEdit'),
  { ssr: false }
)

const VirtualPlant: React.FunctionComponent = () => {
  const router = useRouter();
  return (
    <div>
     
      <DynamicComponentWithNoSSR />
    </div>
  )
}
(VirtualPlant as PageWithLayoutType).layout = MainLayout;
export default VirtualPlant
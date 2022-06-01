import React from 'react'
import PageWithLayoutType from '../../types/pageWithLayout';
import MainLayout from '../../layouts/mainLayout';
import dynamic from 'next/dynamic'
import { useRouter } from 'next/router';

const DynamicComponentWithNoSSR = dynamic(
  () => import('../../components/admin/plantasvirtuales/Map/MapVirtual'),
  { ssr: false }
)

const VirtualPlant: React.FunctionComponent = () => {
  const router = useRouter();
  return (
    <div>
      <div className='absolute text-white top-5 left-20'>
        <div className='flex space-x-4'>
          <button className='p-2 bg-yellow-600 opacity-75 z-1200' onClick={() => { router.back() }}>Atras</button>
        </div>
      </div>
      <DynamicComponentWithNoSSR />
    </div>
  )
}
(VirtualPlant as PageWithLayoutType).layout = MainLayout;
export default VirtualPlant
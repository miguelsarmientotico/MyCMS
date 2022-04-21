import React from 'react'
import PageWithLayoutType from 'types/pageWithLayout'
import MainLayout from 'layouts/mainLayout';
const index: React.FunctionComponent = () => {
  return (
    <div>index</div>
  )
}
(index as PageWithLayoutType).layout = MainLayout;

export default index
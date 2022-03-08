import React from 'react'
import Image from 'next/image'

const LoaderPage = () => {
  let imgLogo = '/img/logo2.png'
  let imgLoading = '/img/ajax-loader.gif';


  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center flex bg-colorbottom1">
        <img src={imgLogo} className="w-64" />
        <img src={imgLoading} className="ml-3 w-6" />
    </div>
  )
}

export default LoaderPage

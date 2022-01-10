import React from 'react'
import Image from 'next/image'

const LoaderPage = () => {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black">
      <div className="relative w-400 h-400 m-auto">
        <Image src="/utilities/firstLoading.gif" layout="fill" />
      </div>
    </div>
  )
}

export default LoaderPage

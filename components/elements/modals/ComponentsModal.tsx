import React, { useState, useRef, useEffect } from 'react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { string } from 'yup/lib/locale';

interface HeaderModal  {
  title: string;
  className?: string;
}

export const HeaderModal = ({ title, className=""}: HeaderModal) => {
 

  return (
      <div className={`text-lg text-pantone-325 font-bold uppercase text-center ${className}`}>{title}</div>
  );
}


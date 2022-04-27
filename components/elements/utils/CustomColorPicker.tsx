import React, { useState, useRef, useEffect } from 'react';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { string } from 'yup/lib/locale';

interface PropsModalDelete  {
  colorHex : any;
}

const CustomColorPicker = ({ colorHex}: PropsModalDelete) => {
  

  return (
    colorHex && <div className='inline-block w-4 h-4' style={{backgroundColor: colorHex}}></div>
  );
}

export default CustomColorPicker;

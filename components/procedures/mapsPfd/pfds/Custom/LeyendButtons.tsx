import React, { useEffect, useState } from 'react'

type LeyendInformation = {
  leyend: string,
  color: string,
}

const LeyendButtons = ({ shapes, current, setCurrent }: any) => {
  const [leyends, setLeyends] = useState<LeyendInformation[]>([]);


  const generateButtons = () => {
    let buttons: LeyendInformation[] = [];
    for (const shape of shapes) {
      let tipo = shape?.coordinates_shape?.type;
      let leyend = shape?.coordinates_shape?.leyend;
      let color = shape?.color_shape;
      if (tipo == "polyline") {
        let repeat = buttons.find((element) => element.leyend == leyend)
        if (!repeat) {
          buttons.push({ leyend: leyend, color: color });
        }
      }
    }
    console.log(buttons);
    setLeyends(buttons);
  }
  useEffect(() => {
    if (shapes) {
      generateButtons();
    }
  }, [shapes, current])

  return (
    <div className='relative'>
      <div className='fixed bottom-5 right-16 border-2 border-gray-600 p-2 bg-white' style={{ zIndex: 1100 }}>
        <div className='flex flex-col'>
          {
            leyends?.map((leyend: LeyendInformation) => {
              return (
                <button className={`flex items-center my-2`} onClick={() => {
                  if (current == leyend?.leyend) {
                    setCurrent(undefined);
                  } else {
                    setCurrent(leyend.leyend);
                  }
                }}>
                  <div className={`w-10 h-1 ${current == leyend.leyend ? 'animate-bounce' : ''}`} style={{ backgroundColor: leyend.color }}></div>
                  <div className={`align-middle mx-2 my-1 ${current == leyend.leyend ? 'animate-bounce' : ''}`} style={{ color: leyend.color }}>{leyend.leyend}</div>
                </button>
              )
            })
          }
        </div>
      </div>
    </div>
  )
}

export default LeyendButtons
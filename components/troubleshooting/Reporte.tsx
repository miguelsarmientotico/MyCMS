import React, { Component, useEffect, useState } from 'react'


import { useSession } from 'next-auth/client';
import { useRouter } from 'next/router';
import jsPDF from 'jspdf'
import { Button } from 'primereact/button';

const invisibleStyle = {
  visibility: 'hidden'
};

const getDate = (date: any) => {
  if (date) {
    const ndate = new Date(date);
    const dia = ndate.getDate();
    const mes = ndate.getMonth() + 1;
    const year = ndate.getFullYear();
    const hour = ndate.toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true })
    const fecha = (dia > 10 ? dia : `0${dia}`) + "-" + (mes > 10 ? mes : `0${mes}`) + "-" + year + " | " + hour;
    return fecha;
  }
}
export const Reporte = ({ data }: any) => {

  const generatePDF = () => {
    let doc = new jsPDF('p', 'pt', 'a4');
    doc.setFontSize(12);
    let elementHtml: any = document.querySelector('#contenido_pdf');
    doc.html(elementHtml, {
      margin: [40, 40, 40, 40],
      callback: function (pdf) {
        pdf.save("reporte.pdf");

      }
    })
  }
  const textHtml = (text:any) => {
    text = text?.replaceAll('\\n', '<br>');
    text = text?.replaceAll('\n', '<br>')
    return text;
  }


  return (
    <div >
      <div id='pdf'>
        <div id="contenido_pdf">
          <div className='pdf_titulo mb-1'>{data?.event}</div>
          <p className="pdf_p"><strong className='mr-1'>Fecha</strong><br></br>{getDate(new Date(data?.date + ""))}</p>
          <p className="pdf_p"><strong className='mr-1'>Super Intendente</strong><br></br> {data?.superintendent}</p>
          <p className="pdf_p"><strong className='mr-1'>Supervisor</strong><br></br> {data?.supervisor}</p>
          <p className="pdf_p"><strong className='mr-1'>Operador</strong><br></br>{data?.operators}</p>
          <p className="pdf_p"><strong className='mr-1'>Tiempo de Parada</strong><br></br> {data?.downtime}</p>
          <p className="pdf_p"><strong className='mr-1'>Causa</strong><span dangerouslySetInnerHTML={{ __html: "<br>" + textHtml(data?.attributed_cause) }} /></p>
          <p className="pdf_p"><strong className='mr-1'>Detalle</strong><span dangerouslySetInnerHTML={{ __html: "<br>" + textHtml(data?.details) }} /></p>
          <p className="pdf_p"><strong className='mr-1'>Acciones Tomadas</strong><span dangerouslySetInnerHTML={{ __html: "<br>" + textHtml(data?.take_actions) }} /></p>
          <p className="pdf_p"><strong className='mr-1'>Resultados</strong><span dangerouslySetInnerHTML={{ __html: "<br>" + textHtml(data?.results) }} /></p>

          {data?.equipment &&
            <p className="pdf_p"><strong className='mr-1'>Equipo </strong><br></br>
              <span className='text-blue-600 font-bold'>{`(${data?.equipment?.code})`}</span>
              <span className='mx-1'>{data?.equipment?.name} </span>
              <span>{data?.equipment?.name_english} </span>
            </p>}
          <div>
            {
              data?.attachments.map((att: any, index: number) => {
                return (
                  <img src={att.url} className="img_reporte"></img>
                )
              })
            }

          </div>
        </div>


      </div>
      <div className='text-right'>
        <Button label="Descargar" icon="pi pi-download" className=" p-button-sm p-button-info" onClick={generatePDF} />
      </div>

    </div>
  )

}

export default Reporte;

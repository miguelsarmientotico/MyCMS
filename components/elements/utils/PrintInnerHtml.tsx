
interface PropsInnerHtml {
  value: any;
}

export const PrintInnerHtml = ({ value }: PropsInnerHtml) => {
  return (
    <div dangerouslySetInnerHTML={{ __html: value }} />
  );
}
interface PropsCustomLabelInfo {
  value: any;
  label: string;
}
export const CustomLabelInfo = ({ label, value }: PropsCustomLabelInfo) => {

  return <>
    <span className="text-lg text-pantone-325 font-medium">{label}</span>
    <div>{value}</div>
  </>
}

export const CustomLabelInfoHtml = ({ label, value }: PropsCustomLabelInfo) => {
  return <>
    <span className="text-lg text-pantone-325 font-medium">{label}</span>
    <PrintInnerHtml value={value}></PrintInnerHtml>
  </>
}



export default PrintInnerHtml;

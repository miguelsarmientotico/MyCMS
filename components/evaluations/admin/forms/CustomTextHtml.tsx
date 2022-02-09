
import { useState } from "react";
import { RichTextEditorComponent, HtmlEditor, Inject, Toolbar, QuickToolbar, Image, Link, IToolbarItems, QuickToolbarSettingsModel } from '@syncfusion/ej2-react-richtexteditor';
const CustomTextHtml = ({ label, value, onChange, errors }: any) => {
  const [valueText, setValueText] = useState("");
  const [richText, setRichText] = useState<any>();
  const image: (string | IToolbarItems)[] = ['Replace', 'Align', 'Caption', 'Remove', 'InsertLink', 'OpenImageLink', '-',
    'EditImageLink', 'RemoveImageLink', 'Display', 'AltText', 'Dimension',
    {
      tooltipText: 'Rotate Left',
      template: '<button class="e-tbar-btn e-btn" id="roatateLeft"><span class="e-btn-icon e-icons e-rotate-left"></span>'
    },
    {
      tooltipText: 'Rotate Right',
      template: '<button class="e-tbar-btn e-btn" id="roatateRight"><span class="e-btn-icon e-icons e-rotate-right"></span>'
    }];
  const quickToolbarSettings: QuickToolbarSettingsModel = {
    image: image
  }
  const customOnChangeNotNull = (object:any)=>{
      let value = object.value;
      if(!value){
        value = "";
      } 
      onChange(value);
  }
  return (<div>
    <div className="mb-1">{label}</div>
    <RichTextEditorComponent id="imageRTE"
      ref={(richtexteditor) => { setRichText(richtexteditor) }}
      quickToolbarSettings={quickToolbarSettings}
      change={customOnChangeNotNull}
      insertImageSettings={{ saveFormat: 'Base64' }}
      value={value}
    >
      <Inject services={[HtmlEditor, Toolbar, Image, Link, QuickToolbar]} />
    </RichTextEditorComponent>
    <small className="p-error p-d-block">{errors}</small>
  </div>

  )
}

export default CustomTextHtml

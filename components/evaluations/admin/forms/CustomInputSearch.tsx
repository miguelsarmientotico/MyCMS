import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { useState } from "react";

interface CustomInputSearch {
  onSubmit: (value: string) => void;
}
const CustomInputSearch = ({ onSubmit }: CustomInputSearch) => {

  const [text, setText] = useState<string>("");


  const handleSubmit = () => {
    onSubmit(text);
  }

  const handleKeypress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  }

  return (
    <div className="p-field">
      <div className="p-inputgroup">

        <InputText placeholder="Buscar..." value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
          onKeyDown={(e) => handleKeypress(e)}
        />
        <Button icon="pi pi-search" className="p-button-primary" onClick={handleSubmit} />

      </div>
   
    </div>

  )
}

export default CustomInputSearch

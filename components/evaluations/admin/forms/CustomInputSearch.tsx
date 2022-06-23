import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { useEffect, useState } from "react";

interface CustomInputSearch {
  onSubmit: (value: string) => void;
  reset?: any;
}
const CustomInputSearch = ({ onSubmit, reset }: CustomInputSearch) => {

  const [text, setText] = useState<string>("");

  useEffect(() => {
    if (reset) {
      reset.current = resetForm;
    }

  }, [])

  const handleSubmit = () => {
    onSubmit(text);
  }

  const resetForm = () => {
    setText("");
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

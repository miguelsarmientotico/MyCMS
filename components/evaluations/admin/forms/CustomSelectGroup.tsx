import { Badge } from "primereact/badge";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog"
import { InputText } from "primereact/inputtext";
import Select from 'react-select'
import React, { CSSProperties } from 'react';
import { options } from "next-auth/client";


export interface GroupedOption {
  readonly label: string;
  readonly options: readonly any[];
}

const CustomSelectGroup = ({ options, onChange, value}: any) => {
  const groupStyles = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  };
  const groupBadgeStyles: CSSProperties = {
    backgroundColor: '#EBECF0',
    borderRadius: '2em',
    color: '#172B4D',
    display: 'inline-block',
    fontSize: 12,
    fontWeight: 'normal',
    lineHeight: '1',
    minWidth: 1,
    padding: '0.16666666666667em 0.5em',
    textAlign: 'center',
  };

  const formatGroupLabel = (data: GroupedOption) => (
    <div style={groupStyles}>
      <span>{data.label}</span>
      <span style={groupBadgeStyles}>{data.options.length}</span>
    </div>
  );

  
  
  return (
    <Select<any, false, any>
      value={value}
      options={options}
      formatGroupLabel={formatGroupLabel}
      onChange={onChange}
    />
  );

}


export default CustomSelectGroup;

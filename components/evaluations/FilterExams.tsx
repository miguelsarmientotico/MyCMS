import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { getGeneralQuestions } from 'api/FetchData/evaluations/ExamsService';
import CustomSelectGroup from './admin/forms/CustomSelectGroup';
import { useGetCustomSession } from 'hooks/useCustomSession';



export const FilterExam = ({ handleChange, handleFilterDefault, filterCurrent, areas }: any) => {

  const Router = useRouter();
  const defaultFiltro = { value: 0, label: "Todos", id: -1 }
  const [filtro, setFiltro] = useState<any>([]);

  const agruparArearSegunNivel = (areas: any[]) => {
    let groups: any[] = [];
    let todos = {
      label: "Todos",
      options: [{ ...defaultFiltro }],
    };

    areas.forEach(area => {
      let nivel = groups.find((nivel: any) => nivel.id == area.parent_id);
      if (!nivel) {
        nivel = {
          label: area?.parent?.name,
          options: [],
          id: area.parent_id
        }
        groups.push(nivel)
      }
      nivel.options.push({
        label: area.name,
        value: area.id
      });


    })
    groups.unshift(todos);
    return groups;
  }

  const setAreasSelect = () => {
    let grupo = agruparArearSegunNivel(areas);
    setFiltro(grupo);
    if (Router.query.id) {
      let area = areas.find((area: any) => area.id == Router.query.id);
      if (area) {
        handleFilterDefault({ label: area.name, value: area.id })
      }
    }
    else {
      handleFilterDefault(defaultFiltro);
    }
  }

  useEffect(() => {
    if (areas) {
      setAreasSelect();
    }
  }, [areas])


  return <>
    <div className='w-full'>
      <CustomSelectGroup
        options={filtro}
        value={filterCurrent}
        onChange={handleChange}
      >
      </CustomSelectGroup>
    </div>
  </>
}

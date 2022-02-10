import React, { useEffect, useState } from 'react';
import { useSession } from 'next-auth/client'
import axios from 'axios';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { getGeneralQuestions } from 'api/FetchData/evaluations/ExamsService';
import CustomSelectGroup from './admin/forms/CustomSelectGroup';


export const FilterExam = ({ handleChange, handleFilterDefault, filterCurrent }: any) => {

  const Router = useRouter();
  const [session, loading] = useSession();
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

  const getAreas = () => {
    getGeneralQuestions(session?.accessToken).then(data => {
      console.log(data.data.data);
      let areas = data.data.data;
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

    });
  }

  useEffect(() => {
    if (session) {
      getAreas();
    }
  }, [session])


  return <CustomSelectGroup options={filtro} value={filterCurrent} onChange={handleChange}></CustomSelectGroup>

}

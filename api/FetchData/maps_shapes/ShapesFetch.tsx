//import apiRest from "../AxiosInstance";
import apiRest from "../evaluations/AxiosInstance";
export const getMapWithShape = (map_id: any, token: any) => {
  return apiRest.get(`/maps/mapShapes/${map_id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const getShapeById = (shape_id: any, token: any) => {
  return apiRest.get(`/shapes/getEspecific/${shape_id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  });
}

export const createShape = async (shape: any, token: any) => {
  return apiRest.post(`/shapes/create`, shape,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        accept: 'application/json',
      }
    });
}

export const editeShape = async (id: any, body: any, token: any) => {
  return apiRest.put(`/shapes/update/${id}`, body, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    },
  });
}

export const deleteShape = async (id: any, token: any) => {
  return apiRest.delete(`/shapes/delete/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    }
  });
}

// data.shapes_childs; Array de Shapes de Informacion del Mapa
// data.shapes_enclavamiento_childs; Array de Shapes SIN INFORMACION del Mapa
// data.shapes_enclavamiento_childs[].shapes_parents; Array de IDs de Shapes de Informacion con los cuales esta relacionado

export const getMapWithShapeEnclavamientoChild = (map_id: any, token: any) => {
  return apiRest.get(`/maps/mapShapes/${map_id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  }).then((response: any) => {
    let results = response.data.data;
    parseCoordenadas(results);
    return response;
  });;
}

const parseCoordenadas = (data: any) => {
  let shapes_enclavamiento_childs: any[] = [];
  data?.shapes_childs.forEach((shape: any) => {
    if (shape.coordinates_shape) {
      shape.coordinates_shape = JSON.parse(shape.coordinates_shape);
      if (shape.child_shapes) {
        parseJson(shape.child_shapes);
        /* Elemenos Unicos Shapes */
        shape.child_shapes.forEach((element: any) => {
          element.shapes_parents = [shape.id];
          let index = shapes_enclavamiento_childs.findIndex((unique: any) => unique.id == element.id);
          if (index < 0) {
            shapes_enclavamiento_childs.push(element);
          } else {
            if (shapes_enclavamiento_childs[index].shapes_parents.indexOf(shape.id) < 0) {
              shapes_enclavamiento_childs[index].shapes_parents.push(shape.id);
            }
          }
        });
      }
    }
  })
  data.shapes_enclavamiento_childs = shapes_enclavamiento_childs;
};

const parseJson = (data: any) => {
  data.forEach((shape: any) => {
    if (shape.coordinates_shape) {
      shape.coordinates_shape = JSON.parse(shape.coordinates_shape);
    }
  });
}



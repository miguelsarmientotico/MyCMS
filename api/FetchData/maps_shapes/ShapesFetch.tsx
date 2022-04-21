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
        let childShapesUnico = shape.child_shapes.filter((item: any) => {
          return !shapes_enclavamiento_childs.some((element: any) => element.id == item.id);
        })
        shapes_enclavamiento_childs = shapes_enclavamiento_childs.concat(childShapesUnico);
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



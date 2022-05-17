import axiosInstance from "../evaluations/AxiosInstance";

export const getCategoriesByMap = async (id: any, token: any) => {
  return axiosInstance.get(`/shapes/getCategoryShape/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  }).then((response) => {
    let data = response.data.data
    return groupCategoryAndOrphanShapes(data);
  }

  )
}

const groupCategoryAndOrphanShapes = (shapesWithCategory: any) => {
  let categories: any[] = [];
  let orphans_shapes: any[] = [];
  shapesWithCategory.forEach((shape: any) => {
    if (shape.category) {
      let index = categories.findIndex((category: any) => category.id == shape.category.id);
      let shapeData = {
        id: shape.id,
        item_shape: shape.item_shape,
        category_id: shape.category.id
      };

      if (index < 0) {
        let objectCategory = {
          id: shape.category.id,
          name: shape.category.name,
          shapes: [shapeData]
        }
        categories.push(objectCategory);
      } else {
        categories[index].shapes.push(shapeData);
      }

    }
    else {
      let object = {
        id: shape.id,
        item_shape: shape.item_shape,
        category_id: null
      }
      orphans_shapes.push(object)
    }
  })
  return {
    categories, orphans_shapes
  }
};




export const getShapesFromMap = (map_id: any, token: any) => {
  return axiosInstance.get(`/maps/mapShapes/${map_id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  }).then((response) => {
    let shapes = response.data.data.shapes_childs;

    return shapes.map((shape: any) => {
      let { id, item_shape, category_id } = shape
      return {
        id,
        item_shape,
        category_id
      }
    })
  });
}

export const deleteCategory = async (id: any, token: any) => {
  return axiosInstance.delete(`/category/delete/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    }
  });
}

export const createCategory = async (category: any, token: any) => {
  return axiosInstance.post(`/category/create`, category,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        accept: 'application/json',
      }
    });
}

export const editCategoryById = async (id: any, category: any, token: any) => {
  return axiosInstance.post(`/shapes/updatemasiveCategory`, category,
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        accept: 'application/json',
      },
    }
  );
}
import filesLevelsInstance from "../AxiosInstance";

const getFirstLevel = (token: any) => {
  return filesLevelsInstance.get("/levelOneLevel?slug=6", {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  }).then((response: any) => response.data.data[0]);
}

const getEspecificArea = async (id: number, token: any, level: any) => {
  return filesLevelsInstance.get(`/dashboard?area=${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      accept: 'application/json',
    }
  }).then((response: any) => {
    let area = response.data;
    area.data.id = level.id;
    area.data.name = level.name;
    return area;
  });
}

export const getAllAreas = async (token: any) => {
  const firstLevel = await getFirstLevel(token);
  //console.log("first level",firstLevel);
  const levels = firstLevel.levels;
  levels.unshift(firstLevel);
  const dataPromises = levels.map((level: any) => {
    let promiseArea = getEspecificArea(level.id, token, level);
    return promiseArea
  })

  const datas = await Promise.all(dataPromises);
  return datas;

}
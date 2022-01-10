import { Option } from "types/EvaluationType";

export class QuestionClass {
  constructor() {

  }

  changeItemType = (list: any, setFunction: any, item: any) => {
    const newArray = list.map((sItem: any) => {
      if (item.id === sItem.id) {
        return {
          ...item,
        }
      }
      return sItem;
    })
    setFunction(newArray);
    return newArray;
  }

  changeCorrectOption = (list: Option[], setFunction: any, item: any) => {
    const newArray = list.map((sItem: Option) => {
      if (sItem.id == item) {
        return {
          ...sItem,
          answer: 1
        }
      }
      return {
        ...sItem,
        answer: 0
      }
    })
    setFunction(newArray);
  }

  deleteItem = (list: any, setFunction: any, item: any) => {
    const newArray = list.filter((sItem: any) => sItem.id !== item.id);
    setFunction(newArray);
  }
  agregarItem = (list: any, setFunction: any, item: any) => {
    setFunction([...list, item]);
  }

  delay = (ms: any) => new Promise(res => setTimeout(res, ms));

  getRandomNumber = () => {
    return Date.now();
  }
}
export namespace ClickAction{
  let timer:NodeJS.Timeout;
  export function EventClick(event: React.MouseEvent<HTMLButtonElement>, ClickRight:()=>void):void ;
  export function EventClick(event: React.MouseEvent<HTMLButtonElement>, ClickRight:()=>void, DoubleClickRight?:()=>void):void ;
  export function EventClick(event: React.MouseEvent<HTMLButtonElement>, ClickRight:()=>void, DoubleClickRight?:()=>void, ClickLeft?:()=>void):void ;
  export function EventClick(event: React.MouseEvent<HTMLButtonElement>, ClickRight:()=>void, DoubleClickRight?:()=>void, ClickLeft?:()=>void):void {
    event.preventDefault();
    if(ClickLeft!==undefined){
      if(event.button===2){ 
        ClickLeft();
      }
    }
    if(DoubleClickRight!==undefined){
      clearTimeout(timer);
      if(event.detail===1){
        timer = setTimeout(ClickRight, 100);
      }
      else if(event.detail===2){
        DoubleClickRight();
      }
    }
    else{
      if(event.button===0){
        ClickRight();
      }
    }
  }
}

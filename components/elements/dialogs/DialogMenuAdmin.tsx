import {useState} from 'react';
import { Sidebar} from 'primereact/sidebar';
const DialogMenuAdmin = ()=>{
  const [visibleLeft, setVisibleLeft] = useState(false);
  return (
    <div>
      <div className="card">
        <Sidebar visible={visibleLeft} onHide={() => setVisibleLeft(false)}>
          <h3>Left Sidebar</h3>
        </Sidebar>
      </div>
    </div>
  );
}
export default DialogMenuAdmin;

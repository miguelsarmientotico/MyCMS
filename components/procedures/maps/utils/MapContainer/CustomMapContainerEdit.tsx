import { useEffect, useState } from "react";
import { SetEditSystem } from "./config/EditMapConfig";
import CustomMapContainer from "./CustomMapContainer";


interface PropsCustomMapContainerEdit {
  url: string;
  onDrawCreated?: (object: { shape: any, type: any }) => void;
  onDrawStart?: () => void;
  onDrawStop?: () => void;
  maxZoom?: number;
  children?: any;
}

const CustomMapContainerEdit = ({ url, maxZoom = 1, children, onDrawCreated, onDrawStart, onDrawStop }: PropsCustomMapContainerEdit) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <CustomMapContainer url={url} maxZoom={maxZoom}>
      <SetEditSystem loaded={loaded} setLoaded={setLoaded} onDrawCreated={onDrawCreated} onDrawStart={onDrawStart} onDrawStop={onDrawStop} />
      {children}
    </CustomMapContainer>
  );
}

export default CustomMapContainerEdit

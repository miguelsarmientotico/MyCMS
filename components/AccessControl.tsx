import { hasPermission } from "../api/Utils/UtilPermissions";



interface PropsAccessControl {
  permissions: string[];
  permission: string;
  children: any;
}

const AccessControl = ({ permissions, permission, children }: PropsAccessControl) => {
  let haveAccess = hasPermission(permissions, permission);
  if(haveAccess){
    return children;
  }else {
    return true;
  }
  
}

export default AccessControl
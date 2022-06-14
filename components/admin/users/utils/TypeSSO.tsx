import { Badge } from "primereact/badge";
import { EnumTypeSSO, User } from "types/Users/Users"


interface Props {
    user: User;
}
export const TypeSSO = ({ user }: Props) => {

    switch (user.sso) {
        case EnumTypeSSO.AZURE:
            return <Badge value={user.sso_to_string} className="mr-2" severity="info" />
        case EnumTypeSSO.EMAIL:
            return <Badge value={user.sso_to_string} className="mr-2" severity="success" />
        default:
            return <></>

    }
}
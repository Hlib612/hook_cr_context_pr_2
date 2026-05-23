import { userContext } from "./userContext";
import { useContext } from "react";

function Profile () {
    console.log('error')
    const user = useContext(userContext);
    return(
        <div>
            <h1>Hello {user.name}</h1>
            <p>{user.age}</p>
        </div>
    )
}

export default Profile
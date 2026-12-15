import Nav from "./Nav";
import { Outlet } from "react-router-dom";

const Layout = () => {
    return (

        <div className={"row mt-5"}>

            <div className={"col-3 bg-light"}>
                {/* Left Sidebar */}
                <Nav/>
            </div>
            <div className={"col-9"}>

                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default Layout;

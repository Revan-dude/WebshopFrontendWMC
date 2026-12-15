import { Link } from "react-router-dom";

const Nav = () => {
    return (
        <nav>

            <ul className={"nav flex-column"}>
                <li className={"nav-item"}>
                    <Link to={"/Products"}>products</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Nav;

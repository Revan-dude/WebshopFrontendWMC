import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Layout from "./Components/Layout";
import Products from "./Components/Products";
import "./App.css";

function App() {

    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route path="Products" element={<Products />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
export default App;

import {useState} from "react";
import type {IProduct} from "../models/IProduct.ts";
import * as React from "react";

const ProductForm = () => {
    const [products, setProduct] = useState<IProduct[]>([]);

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        try {
            e.preventDefault()

            const data = new FormData(e.currentTarget)
            e.currentTarget.reset()



            const response = await fetch("http://localhost:3001/api/products", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: data.get("name"),
                    price: Number(data.get("price")),
                    inStocked: Boolean(data.get("inStock")?.valueOf() == "on")
                })
            })
        } catch (e) {
            console.log(e);
        }
    };

    return (
        <>
            <h1>Neues Produkt einfuegen</h1>
            
            <form onSubmit={handleSubmit}>
                <fieldset>
                    <div className={"row"}>
                        <div className={"col-2"}>
                            <label>Name</label>
                        </div>
                        <div className={"col-1"}>
                            <label ref={""}>Preis</label>
                        </div>
                        <div className={"col-1"}>
                            <label>Auf Lager</label>
                        </div>
                        <div className={"col-1"}>
                            <label></label>
                        </div>
                    </div>
                    <div className={"row"}>
                        <div className={"col-2"}>
                            <input type={"text"} name={"name"} placeholder={" "} required={true} id={"text"}/>
                        </div>
                        <div className={"col-1"}>
                            <input type={"number"} name={"price"} placeholder={" "} required={true} min={0}/>
                        </div>
                        <div className={"col-1"}>
                            <input type={"checkbox"} name={"inStock"} placeholder={" "} checked={false}/>
                        </div>
                        <div className={"col-1"}>
                            <button type={"submit"}>Submit</button>
                        </div>
                    </div>
                </fieldset>
            </form>
        </>
    );
};

export default ProductForm;
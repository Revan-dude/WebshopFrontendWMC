import { useState } from "react";

import type {IProduct} from "../models/IProduct.ts";

export default function Products() {

    const [products, setProducts] = useState<IProduct[]>([]);

    const getProducts = async () => {
        try {
            const response = await fetch("http://localhost:3001/api/products");

            if (!response.ok) {
                throw new Error("Fehler beim Laden");
            }

            const data = await response.json();
            setProducts(prevState => [...prevState, data]);
        } catch (e) {
            console.log(e);
        }
    };

    const deleteProduct = async (id: number) => {
        try{
            const response = await fetch("http://localhost:3001/api/products/" + id, {
                method: "DELETE"
            });

            const deletedObject:IProduct = await response.json()

            console.log("Deleted Object: " + deletedObject);
        } catch(e){
            console.error(e)
            throw e;
        }
    }

    return (
        <>
            <button onClick={getProducts}>
                Produkte anzeigen
            </button>

            <table className="table table-bordered">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Preis</th>
                    <th>Auf Lager</th>
                    <th></th>
                    <th></th>
                </tr>
                </thead>

                <tbody>
                {products.map(product => (
                    <tr key={product.id}>
                        <td>{product.id}</td>
                        <td>{product.name}</td>
                        <td>{product.price}</td>
                        <td>{String(product.inStock)}</td>
                        <td><button onClick={() => deleteProduct(product.id)}>
                            Produkte anzeigen
                        </button></td>
                    </tr>
                ))}
                </tbody>
            </table>
        </>
    );
}
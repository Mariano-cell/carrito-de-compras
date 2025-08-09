import { useContext, useEffect, useState } from "react"
import Swal from "sweetalert2"
import { CardComponent } from "../components/CardComponent"
import '../styles/ProductsPage.css'
import { ProductContext } from "../context/ProductContext"
import { CartContext } from "../context/CartContext"


export const ProductsPage = () => {

    // aca estaba el fetch que migramos a ProductProvider.jsx

    const {products} = useContext(ProductContext)

    const { addProduct, removeProduct } = useContext (CartContext)

    return (
        <>
            <h2>Productos</h2>

            {products.map(product => (
                <CardComponent
                    image={product.image}
                    title={product.title}
                    description={product.description}
                    price={product.price}
                    key={product.id}
                    id={product.id}
                    handlerAdd={()=> addProduct(product)}
                    handlerRemove={()=> removeProduct(product.id)}
                />
            ))}

        </>
    )
}



import { NavBarComponent } from "./components/NavBarComponent"
import { ProductProvider } from "./context/ProductProvider"
import { CartPage } from "./pages/CartPage"
import { ProductsPage } from "./pages/ProductsPage"
import { Navigate, Routes, Route } from "react-router-dom"
import { CartProvider } from "./context/CartProvider"


export const CarritoApp = () => {
    return (
        <ProductProvider>
            <CartProvider>
                <NavBarComponent />
                <div className="container">
                    <Routes>
                        <Route path='/' element={<ProductsPage />} />
                        <Route path='/carrito' element={<CartPage />} />
                        <Route path='/*' element={<Navigate to='/' />} />
                    </Routes>
                </div>
            </CartProvider>
        </ProductProvider>
    )
}



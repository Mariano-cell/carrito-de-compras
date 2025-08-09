import { Badge } from "@mui/material"
import { ShoppingCart } from '@mui/icons-material'
import { NavLink } from "react-router-dom"
import "../styles/NavBarComponent.css"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"

export const NavBarComponent = () => {

    const { shoppingList } = useContext(CartContext)

    return (
        <>
        <nav className="navbar navbar-expand-lg bg-body-tertiary m-1 rounded-2 mx-auto custom-navbar"
            style={{ border: "2px solid black" }}>
            <div className="container-fluid">

                <div className="d-flex align-items-center">
                    <NavLink to="/" className="navbar-brand">HiperCompras</NavLink>

                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div className="navbar-nav">
                            <NavLink className="nav-link" aria-current="page" to="/">Productos</NavLink>
                        </div>
                        <div className="navbar-nav">
                            <NavLink className="nav-link" aria-current="page" to="/carrito">Carrito</NavLink>
                        </div>
                    </div>
                </div>

                {/* Carrito alineado a la derecha */}
                <div>
                    <NavLink to="/carrito" className="cart-icon">
                        <Badge badgeContent={shoppingList.length} color="primary">
                            <ShoppingCart />
                        </Badge>
                    </NavLink>
                </div>
            </div>
        </nav>

        </>
    )
}


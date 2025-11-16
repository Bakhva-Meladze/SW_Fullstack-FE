import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Header from "./Components/Header/Header";
import CategoryPage from "./Components/CategoryPage/CategoryPage";
import ProductPage from "./Components/ProductPage/ProductPage";
import CartProvider from "./Components/cart/CartProvider";
import Queries from "./querys/Queries";
import UpdateCart from "./Components/cart/UpdateCart";

import "./Style/Style.css";

class App extends React.Component {
    render() {

        return (
            <div className="App">
                <Queries>
                    <UpdateCart>
                        <CartProvider>
                            <BrowserRouter>
                                <Header />
                                <Routes>
                                    <Route path="/" element={<Navigate to="/all" replace />} />
                                    <Route path="/product/:productId" element={<ProductPage />} />
                                    <Route path="/:item" element={<CategoryPage />} />
                                </Routes>
                            </BrowserRouter>
                        </CartProvider>
                    </UpdateCart>
                </Queries>
            </div>
        );
    }
}

export default App;

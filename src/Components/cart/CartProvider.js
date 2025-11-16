import React, {Component} from "react";
import CartContext from "./CartContext";

class CartProvider extends Component {
    constructor(props) {
        super(props);
        this.state = {
            categoryName: ""
        }
    }

    QuantityOfProducts = () => {
        let sumResult = 0;
        this.context.cachedData ? this.context.cachedData.map((value) => (
            sumResult += value.length
        )) : sumResult = 0;

        return sumResult;
    }

    render() {
        console.log("cartProvider");
        const {
            placeOrders,
            queryOfProduct,
            queryOfCategory,
            categoriesQuery,
            DeleteLocalStorage,
            AddProductInCart,
            ChangeProductInCart,
            openCartOverlay,
            cachedData,
            testData,
            productsPrices,
            showCartOverlay,
        } = this.context;
        const {openOverlay} = this.state;
        const {QuantityOfProducts} = this;

        return (
            <CartContext.Provider value={{
                placeOrders, cachedData, productsPrices,showCartOverlay, openOverlay, testData, QuantityOfProducts,
                DeleteLocalStorage, AddProductInCart,openCartOverlay, queryOfProduct, queryOfCategory,
                categoriesQuery, ChangeProductInCart
            }}>
                {this.props.children}
            </CartContext.Provider>
        );
    }
}

CartProvider.contextType = CartContext;
export default CartProvider;
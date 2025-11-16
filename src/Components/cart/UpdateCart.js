import React, {Component} from "react";
import CartContext from "./CartContext";

class UpdateCart extends Component {
    constructor(props) {
        super(props);
        this.state = {
            cachedData: JSON.parse(localStorage.getItem('cartProducts')),

            productsPrices: [],
            showCartOverlay: false
        }
    }

    DeleteLocalStorage = () => {
        this.setState({
            cachedData: null
        });
        localStorage.setItem('cartProducts', null);
    }

    AddProductInCart = (product, choseItemID = [], length = 1) => {
        const productData = {
            id: product.id,
            choseItemID,
            length,
            gallery: product.gallery,
            prices: product.prices,
            items: product.attributes,
            brand: product.brand,
            name: product.name,
        };

        const cachedProducts = JSON.parse(localStorage.getItem("cartProducts")) || [];
        let newProduct = true;

        cachedProducts.forEach((cachedProduct) => {

            if (product.id === cachedProduct.id) {
                let checker = true;
                for (let key in choseItemID) {
                    if (cachedProduct.choseItemID[key] !== choseItemID[key]) {
                        checker = false;
                    }
                }
                
                if (checker === true) {
                    cachedProduct.length += 1;
                    newProduct = false;
                }
            }
        });

        if (newProduct) {
            cachedProducts.push(productData);
        }

        localStorage.setItem("cartProducts", JSON.stringify(cachedProducts));

        this.setState({
            cachedData: cachedProducts,
            showCartOverlay: true,
        });
    };


    ChangeProductInCart = (type, key) => {
        let cachedCartData = this.state.cachedData;
        console.log(this.state.cachedData);
        cachedCartData[key].length += (type === "increase" ? 1 : -1);

        if (this.state.cachedData[key].length === 0) {
            cachedCartData.splice(key, 1);
            localStorage.setItem("cartProducts", JSON.stringify(cachedCartData));
        }

        this.setState({
            cachedData: cachedCartData
        });
        localStorage.setItem("cartProducts", JSON.stringify(cachedCartData.length < 1 ? null : cachedCartData));
    }
    openCartOverlay = () => {
        this.setState({showCartOverlay: !this.state.showCartOverlay})
    }

    render() {
        const {placeOrders, queryOfProduct, queryOfCategory, categoriesQuery} = this.context;
        const {cachedData, productsPrices, showCartOverlay} = this.state;
        const {DeleteLocalStorage, AddProductInCart, ChangeProductInCart, openCartOverlay} = this;

        return (
            <CartContext.Provider value={{
                placeOrders, queryOfProduct, queryOfCategory, categoriesQuery,
                cachedData, productsPrices, showCartOverlay,
                DeleteLocalStorage, AddProductInCart, ChangeProductInCart, openCartOverlay
            }}>
                {this.props.children}
            </CartContext.Provider>
        );
    }
}

UpdateCart.contextType = CartContext;

export default UpdateCart

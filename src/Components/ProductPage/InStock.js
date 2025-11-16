import React, { Component } from "react";

class InStock extends Component {

    render() {


        return (
            <button
                className={
                    this.props.attributes.length !== 0 && !this.props.permissionToAddDataInCart
                        ? "disable"
                        : "buttonAdd"
                }
                disabled={

                    (this.props.attributes.length !== 0 && !this.props.permissionToAddDataInCart)
                }
                onClick={() =>
                    this.props.permissionToAddDataInCart ||
                    this.props.product?.attributes?.length === 0
                        ? this.props.AddProductInCart(this.props.product, this.props.selectedAttributes)
                        : alert("please select one of these options")
                }
                data-testid="add-to-cart"
            >
                ADD TO CART
            </button>
        );
    }
}

export default InStock;




import React, { Component } from "react";

class OutOfStock extends Component {
    render() {
        return (
            <button
                className="disable"
                onClick={() => alert("This product is currently out of stock")}
                data-testid="out-of-stock"
            >
                OUT OF STOCK
            </button>
        );
    }
}

export default OutOfStock;

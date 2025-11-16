import React, { Component } from "react";
import { Link } from "react-router-dom";
import cartIcon from "../../images/whiteCart.svg";

export default class OutOfStockProductCard extends Component {
    render() {

        return (
            <div className="product-card"
                 data-testid={`product-${this.props.productCategory.name.replace(/\s+/g, '-').toLowerCase()}`}>
                <span className={ "value-stock"}>
                    {"OUT OF THE STOCK"}
                </span>
                <Link to={`/product/${this.props.productCategory.id}`}>
                    <img className={"out-stock"}
                         src={this.props.productCategory.gallery[0]}
                         alt="Product"/>
                </Link>
                <div className="container-data">
                    <div className="name"><span>{this.props.productCategory.name}</span>
                        <div className='currency'>
                            {`${this.props.productCategory.prices[0]?.currency.symbol} ${this.props.productCategory.prices[0]?.amount}`}
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

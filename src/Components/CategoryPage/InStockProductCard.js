import React, { Component } from "react";
import { Link } from "react-router-dom";
import cartIcon from "../../images/whiteCart.svg";

export default class InStockProductCard extends Component {

    render() {

        return (
            <div className="product-card"
                 data-testid={`product-${this.props.productCategory.name.replace(/\s+/g, '-').toLowerCase()}`}>
                <span className={"hide"}>
                </span>
                <Link to={`/product/${this.props.productCategory.id}`}>
                    <img className={"pictures"}
                         src={this.props.productCategory.gallery[0]}
                         alt="Product"/>
                </Link>
                <div className="container-data">
                    <div className="name"><span>{this.props.productCategory.name}</span>
                        <div className='currency'>
                            {`${this.props.productCategory.prices[0]?.currency.symbol} 
                              ${this.props.productCategory.prices[0]?.amount}`}
                        </div>
                    </div>
                    {this.props.productCategory.inStock ?
                        <div className="basket-img">
                            <img className="img-value"
                                 onClick={() => this.props.AddProductInCart
                                 (
                                     this.props.productCategory,
                                     this.props.state
                                 )}
                                 src={cartIcon} alt="Cart"/>
                        </div> : ""
                    }
                </div>
            </div>

        );
    }
}

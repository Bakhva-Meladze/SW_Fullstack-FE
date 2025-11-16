import React from "react";
import url from "../../helper/url";
import parse from "html-react-parser";
import Slider from "./Slider";
import Items from "./AttributesItems";
import CartContext from "../cart/CartContext"
import Loading from "../../helper/Loading";
import { withRouter } from "../../helper/withRouter";
import InStock from "./InStock";
import OutOfTheStock from "./OutOfTheStock";
import AttributesItems from "./AttributesItems";


class ProductPage extends React.Component {
    static contextType = CartContext;

    constructor(props) {
        super(props);
        this.state = {
            product: [],
            description: '',
            attributes: [],
            hasError: "",
            currencySymbol: [],
            img: [],
            loading: true,
            key: null,
            permissionToAddDataInCart: false
        }

    }

    componentDidMount() {
        this.fetchProductData();
    }

    fetchProductData() {
        const responseOptions = {
            method: 'POST',
            body: JSON.stringify({
                query: this.context.queryOfProduct(this.props.router.params.productId)
            })
        }

        fetch(url, responseOptions).then(response => response.json()).then(responseData => {
            this.setState({
                product: responseData.data.product,
                img: responseData.data.product.gallery,
                attributes: responseData.data.product.attributes,
                description: responseData.data.product.description,
                currencySymbol: responseData.data.product.prices,
                loading: false

            });
        }).catch(error => {
            console.error('Error in ProductPage:', error);

            throw error
        })
    }

    addSelectItem = (selectedAttributes) => {
        let lengthOfSelectedAttr = Object.keys(selectedAttributes).length;
        const permissionToAddDataInCart = this.state.attributes.length === lengthOfSelectedAttr;
        this.setState({ selectedAttributes, permissionToAddDataInCart });
    }


    render() {

        return (
            <CartContext.Consumer>
                {({AddProductInCart}) => (
                    this.state.loading ?
                        <Loading />
                        :
                        <div className="main-product">
                            <Slider className="container-pic" img={this.state.img}/>
                            <div className="product-details">
                                <div>
                                    <p className="brand">{this.state.product?.brand}</p>
                                    <p className="name">{this.state.product?.name}</p>
                                    <AttributesItems itemAttributes={this.state.attributes}
                                           addSelectItem={this.addSelectItem}
                                    />
                                    <p className="price"> Price:</p>
                                    <div className='currency'>
                                        {`${this.state.currencySymbol[0]?.currency.symbol} ${this.state.currencySymbol[0]?.amount}`}
                                    </div>
                                    {this.state.product.inStock === true?(
                                            <InStock
                                                attributes={this.state.attributes}
                                                product={this.state.product}
                                                selectedAttributes={this.state.selectedAttributes}
                                                permissionToAddDataInCart={this.state.permissionToAddDataInCart}
                                                AddProductInCart={AddProductInCart}
                                            />
                                        ):
                                        (<OutOfTheStock />)
                                    }
                                    <div data-testid='product-description'>
                                        {parse(this.state.product.description ?? '')}
                                    </div>
                                </div>
                            </div>
                        </div>
                )}
            </CartContext.Consumer>
        )
    }
}

export default withRouter(ProductPage)

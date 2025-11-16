import React from "react";
import iconBox from "../../images/logo.svg";
import url from "../../helper/url";
import Category from "./Category";
import CartContext from "../cart/CartContext";
import Overlay from "./overlay/Overlay";
import Loading from "../../helper/Loading";
import { withRouter } from "../../helper/withRouter";


class Header extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            categories: [],
            error: null,
            loading: true,
        }
    }

    async componentDidMount() {
        await this.fetchCurrencyData();


    }

    async fetchCurrencyData() {
        const responseOption = {
            method: 'POST',
            body: JSON.stringify({
                query: this.context.categoriesQuery()
            })
        }
        try {
            const response = await fetch(url, responseOption);
            const responseData = await response.json();
            this.setState({
                categories: responseData.data.categories,
                loading: false
            });
        } catch (Error) {
            this.setState({
                error: Error
            })
        }
    }



    render() {

        return (
            <CartContext.Consumer>
                {(context) => (
                    <>
                        <div className="header">
                            {this.state.loading ? <Loading/> : ''}
                            <Category
                                categories={this.state.categories}
                            />
                            <div className="logo"><img src={iconBox} alt="logo"/></div>
                            <div className="right">
                                <Overlay  showCartOverlay={context.showCartOverlay}/>
                            </div>
                        </div>
                        {context.showCartOverlay ?
                            <div onClick={context.openCartOverlay} className='overlay'></div> : ''
                        }
                    </>
                )}
            </CartContext.Consumer>
        )
    }
}

Header.contextType = CartContext;

export default withRouter(Header)
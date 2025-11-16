import React from "react";
import url from "../../helper/url.js";
import CartContext from "../cart/CartContext";
import ProductCard from "./ProductCard";
import Loading from "../../helper/Loading";
import { withRouter } from "../../helper/withRouter";

class CategoryPage extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            productsCategory: [],
            loading: true,
        };
    }

    componentDidMount() {
        this.fetchCategoryProducts();
    }

    componentDidUpdate(prevProps) {
        const { item } = this.props.router.params;
        if (prevProps.router.params.item !== item) {
            this.setState({ selectedCategory: item, loading: true }, () => {
                this.fetchCategoryProducts();
            });
        }
    }

    fetchCategoryProducts() {
        const { item } = this.props.router.params;
        const { queryOfCategory } = this.context;

        fetch(url, {
            method: "POST",
            body: JSON.stringify({ query: queryOfCategory(item) }),
        })
            .then((res) => res.json())
            .then((data) => {
                this.setState({
                    productsCategory: data.data.products,
                    loading: false,
                });
            });
    }

    render() {
        const { AddProductInCart } = this.context;

        if (this.state.loading) return <Loading />;

        return (
            <div className="category-page">
                {this.state.productsCategory.map((productCategory) => (
                    <ProductCard
                        key={productCategory.id}
                        productCategory={productCategory}
                        AddProductInCart={AddProductInCart}
                    />
                ))}
            </div>
        );
    }
}

CategoryPage.contextType = CartContext;

export default withRouter(CategoryPage);

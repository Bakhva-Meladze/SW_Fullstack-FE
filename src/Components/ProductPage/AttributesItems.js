import React from "react";
import TextItem from "./attributesItems/TextItem";
import ColorItem from "./attributesItems/ColorItem";

class AttributesItems extends React.Component {

    constructor(props) {
        super(props);
        this.state = {};
    }

    addSelectItem = (id, items) => {
        console.log(id,items);
        this.setState({
                [id]: items
            }, () => {
                this.props.addSelectItem(this.state);
            }
        );
    }

    render() {
        return (
            <div>
                {this.props.itemAttributes?.map((attributes, key) => (
                    <div key={key}>
                        <p key={attributes.id} className="size">{attributes.id}</p>
                        <div className="items"
                             data-testid={`product-attribute-${attributes.name.replace(/\s+/g, '-').toLowerCase()}`}>
                            {attributes.items?.map((item, index) => (
                                attributes.id === "color" ?
                                    <ColorItem
                                        index={index}
                                        key={index}
                                        attributes={attributes}
                                        state={this.state}
                                        addSelectItem={this.addSelectItem}
                                        itemAttributes={this.props.itemAttributes[key].id}
                                        item ={item}/>
                                    :
                                    <TextItem
                                        index={index}
                                        key={index}
                                        attributes={attributes}
                                        state={this.state}
                                        addSelectItem={this.addSelectItem}
                                        itemAttributes={this.props.itemAttributes[key].id}
                                        item ={item}
                                    />

                            ))}
                        </div>
                    </div>
                ))}
            </div>
        )
    }
}

export default AttributesItems
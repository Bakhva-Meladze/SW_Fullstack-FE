
import React from 'react';

class ColorItem extends React.Component {

    constructor(props) {
        super(props);
    }

    render(){
        const {index,state, item, attributes, addSelectItem} =  this.props;

        return (
            <div style={{backgroundColor: item.value}}
                 className={`${index === state[attributes.id] ? "color select-color item" : "item"}`}
                 key={item.value}
                 onClick={() => addSelectItem(attributes.id, index)}
                 data-testid={`product-attribute-${
                     attributes.name.replace(/\s+/g, '-').toLowerCase()
                 }-${
                     item.displayValue.replace(/\s+/g, '-')
                 }${index === state[attributes.id] ? '-selected' : ''}`}
            >
            </div>)
    }

}

export default ColorItem;
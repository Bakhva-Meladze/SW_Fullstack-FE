
import React from 'react';

class ColorItemOverlay extends React.Component {

    constructor(props) {
        super(props);
    }

    render() {
        const {index, chooseItemID, item, attributes} = this.props;

        return (
            <div style={{background: `${item.value}`}}
                 className={`${chooseItemID === index ?
                     "select-color item-overlay color" : "item-overlay color"}`}
                 key={item.value}
                 data-testid={`cart-item-attribute-${
                     attributes.name.replace(/\s+/g, '-').toLowerCase()
                 }-${
                     item.displayValue.replace(/\s+/g, '-')
                 }${chooseItemID === index ? '-selected' : ''}`}>
                <p className="value-overlay">
                </p>
            </div>
        )
    }

}

export default ColorItemOverlay;
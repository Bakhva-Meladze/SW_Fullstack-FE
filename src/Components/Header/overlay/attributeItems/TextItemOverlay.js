import React from 'react';




class TextItemOverlay extends React.Component {

    constructor(props) {
        super(props);
    }

    render() {
        const {index, chooseItemID, item, attributes} = this.props;
        return(
        <div
             className={chooseItemID === index ?
                 "item-overlay filter" : "item-overlay"}
             data-testid={`cart-item-attribute-${
                 attributes.name.replace(/\s+/g, '-').toLowerCase()
             }-${
                 item.value.replace(/\s+/g, '-')
             }${this.props.chooseItemID[attributes.id] === index ? '-selected' : ''}`}
        >
            <span className="value-overlay">{item.value}</span>
        </div>
        )
    }

}

export default TextItemOverlay;
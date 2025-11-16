import React from 'react';




class TextItem extends React.Component {

    constructor(props) {
        super(props);
    }

    render(){
       const {index,state, itemAttributes, addSelectItem} =  this.props;

        return (
            <div className={`${index === state[this.props.itemAttributes] ? "color item" : "item"}`}
                  onClick={() => addSelectItem(this.props.itemAttributes, this.props.index)}
                  data-testid={`product-attribute-${
                     this.props.attributes.name.replace(/\s+/g, '-').toLowerCase()
                  }-${
                      this.props.item.value.replace(/\s+/g, '-')
                   }${this.props.index === this.props.state? '-selected' : ''}`}
            ><p className="value">{this.props.item.value}</p>
            </div>)
    }

}

export default TextItem;
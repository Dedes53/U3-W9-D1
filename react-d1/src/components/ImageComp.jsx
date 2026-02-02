import { Component } from "react";

class ImageComp extends Component {
    render() {
        return <img src={this.props.href} alt={this.props.text} />
    }
};

export default ImageComp;
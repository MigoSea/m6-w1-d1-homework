import React, { Component } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Button, Container, Form, FormGroup, Input, Label } from 'reactstrap';
import AppNavbar from './Navbar';

class InventoryEdit extends Component {
  emptyInventory = {
    prodname: '',
    qty: '',
    price: '',
    status: ''
  };

  constructor(props) {
    super(props);
    this.state = {
      item: this.emptyInventory
    };
  }

  async componentDidMount() {
    const id = this.props.match?.params?.id || this.props.params?.id;
    if (id && id !== 'new') {
      try {
        const inventory = await (await fetch(`/api/inventory/${id}`)).json();
        this.setState({item: inventory});
      } catch (err) {
        console.error("Error loading inventory:", err);
      }
    }
  }

  handleChange = (event) => {
    const target = event.target;
    const value = target.value;
    const name = target.name;
    let item = {...this.state.item};
    item[name] = value;
    this.setState({item});
  }

  handleSubmit = async (event) => {
    event.preventDefault();
    const {item} = this.state;

    await fetch('/api/inventory', {
      method: (item._id) ? 'PUT' : 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(item),
    });

    if (this.props.history?.push) {
      this.props.history.push('/inventories');
    } else if (this.props.navigate) {
      this.props.navigate('/inventories');
    }
  }

  render() {
    const {item} = this.state;
    const title = (
      <h2 className="mt-3">
        {/* if item has an id number, otherwise..*/}
        {item._id ? 'Edit Inventory' : 'Add Inventory'}
      </h2>
    );

    return (
      <div>
        <AppNavbar />
        <Container>
          {/* display the appropriate title */}
          {title}
          <Form onSubmit={this.handleSubmit}>
            <FormGroup>
              <Label for="prodname" className="h5 mt-3">Product Name</Label>
              <Input
                type="text"
                name="prodname"
                id="prodname"
                value={item.prodname || ''}
                onChange={this.handleChange}
                autoComplete="prodname"
              />
            </FormGroup>
            <FormGroup>
              <Label for="qty" className="h5 mt-3">Quantity</Label>
              <Input
                type="text"
                name="qty"
                id="qty"
                value={item.qty || ''}
                onChange={this.handleChange}
                autoComplete="qty"
              />
            </FormGroup>
            <FormGroup>
              <Label for="price" className="h5 mt-3">Price</Label>
              <Input
                type="text"
                name="price"
                id="price"
                value={item.price || ''}
                onChange={this.handleChange}
                autoComplete="price"
              />
            </FormGroup>
            <FormGroup>
              <Label for="status" className="h5 mt-3">Status</Label>
              <Input
                type="text"
                name="status"
                id="status"
                value={item.status || ''}
                onChange={this.handleChange}
                autoComplete="status"
              />
            </FormGroup>
            <FormGroup>
              <Button color="primary" type="submit" className="mt-3">Save</Button>{' '}
              <Button color="secondary" className="mt-3" tag={Link} to="/inventories">Cancel</Button>
            </FormGroup>
          </Form>
        </Container>
      </div>
    );
  }
}

// Router v6 Wrapper
export function withRouter(Component) {
  return function(props) {
    const params = useParams();
    const navigate = useNavigate();
    return <Component {...props} params={params} match={{ params }} history={{ push: navigate }} navigate={navigate} />;
  };
}

export default withRouter(InventoryEdit);

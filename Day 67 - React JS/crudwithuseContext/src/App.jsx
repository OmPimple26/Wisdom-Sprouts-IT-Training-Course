import { useState, useContext } from "react";
import "./App.css";
import { myContext } from "../store/Store";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";

function App() {
  const {data,loading,addFlower,setName,setImage,setPrice,deleteFlower} = useContext(myContext);
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // console.log(data);
  // console.log(loading);

  return (
    <>
      <button onClick={()=>{setShow(true)}} style={{backgroundColor:'greenyellow', border:'1px solid black', borderRadius:'4px', marginTop:'2px', marginLeft:'2px', padding:'2px'}}>Add Cake</button>

      {loading ? (
        <h1>Loading...</h1>
      ) : (
        <div className="product-container">
          {data.map((item) => {
            return (
              <div key={item.id} className="product-card">
                <h1>{item.name}</h1>

                <img src={item.image} alt={item.name} />

                <p>{item.price}</p>

                <div className="card-buttons">
                  <button onClick={() => handleEdit(item.id)}>Edit</button>

                  <button onClick={() => deleteFlower(item.id)}>Delete</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add form</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={addFlower}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Name:</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter text..."
                onChange={(e) => {setName(e.target.value)}}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Image:</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter image url..."
                onChange={(e) => {setImage(e.target.value)}}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Price:</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter price..."
                onChange={(e) => {setPrice(e.target.value)}}
              />
            </Form.Group>

            <Button variant="primary" type="submit">
              Add flower
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default App;

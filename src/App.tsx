import React, { useState, useEffect } from "react";
import { Container, Row, Col, Form, Button, Table, Spinner } from "react-bootstrap";
import axios from "axios";

import { FaPencilAlt, FaRegTrashAlt } from "react-icons/fa";

function App() {
  let count = 1;
  const [validated, setValidated] = useState(false);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [noteData, setNoteData] = useState([]);
  const [editClick, setEditClick] = useState(false);
  const [noteId, setNoteId] = useState(null);
  const [isLoading,setIsLoading] = useState(false);

  const getNotes = async () => {
    const res = await axios.get("http://localhost:4000/api/notes");
    setNoteData(res.data);
  };
  useEffect(() => {
    getNotes();
  }, []);

  const handleSubmit = async (event) => {
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      setValidated(true);
      event.preventDefault();
      event.stopPropagation();
    } else {
      setIsLoading(true);
      setValidated(false);
      event.preventDefault();
      const newNote = {
        title: noteTitle,
        content: noteContent,
      };
      await axios.post("http://localhost:4000/api/notes", newNote);

      setNoteTitle("");
      setNoteContent("");
      getNotes();
      setIsLoading(false);
    }
  };

  async function deleteHandle(nId) {
    await axios.delete(`http://localhost:4000/api/notes/${nId}`);
    getNotes();
  }

  function handleEdit(data) {
    setEditClick(true);
    setNoteId(data._id);
    setNoteTitle(data.title);
    setNoteContent(data.content);
  }
  function handleReset() {
    setEditClick(false);
    setNoteTitle("");
    setNoteContent("");
  }
  async function editData(){
    const newEditNote = {
      "title": noteTitle,
      "content": noteContent
    }
await axios.put(`http://localhost:4000/api/notes/${noteId}`,newEditNote ).then(()=>{
  setEditClick(false);
  setNoteTitle('');
  setNoteContent('');
  setNoteId(null);
  getNotes();
})
  }
    console.log("Title", noteTitle);
    console.log("Content", noteContent);

    return (
      <div>
        <Container>
          <Row>
            <Col>
              <h1 style={{ textAlign: "center", fontWeight: "bold" }}>
                Note Taking Application
              </h1>
            </Col>
          </Row>
          <Row>
            <Col></Col>
            <Col
              style={{ background: "#bdc3c7", padding: 20, borderRadius: 10 }}
            >
              <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Row className="mb-3">
                  <Form.Group as={Col} md="12" controlId="validationCustom01">
                    <Form.Label>Note Title</Form.Label>
                    <p>{noteTitle}</p>
                    <Form.Control
                      required
                      type="text"
                      placeholder="Enter Note Title"
                      onChange={(e) => setNoteTitle(e.target.value)}
                      value={noteTitle}
                    />
                    <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                  </Form.Group>
                </Row>
                <Row className="mb-3">
                  <Form.Group as={Col} md="12" controlId="validationCustom02">
                    <Form.Label>Note Content</Form.Label>
                    <p>{noteContent}</p>
                    <Form.Control
                      required
                      type="text"
                      placeholder="Enter Note Content"
                      onChange={(e) => setNoteContent(e.target.value)}
                      value={noteContent}
                    />
                    <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                  </Form.Group>
                </Row>
                {
                editClick ? 
                  <>
                    <Button variant="success" onClick={() => editData()}> Update</Button>
                    <Button
                      variant="secondary"
                      onClick={() => handleReset()}
                      style={{ marginLeft: 10 }}
                    >
                      Reset
                    </Button>
                  </>
                  :
                  isLoading ?
                  <Button variant="primary" disabled>
                  <Spinner
/>
                  Loading...
                </Button>
                 : 
                  <Button type="submit">Add Note</Button>
                }
              </Form>
            </Col>
            <Col></Col>
          </Row>
          <br />
          <hr />
          <Row>
            <Col>
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Content</th>
                    <th>Edit</th>
                    <th>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {noteData
                    .slice()
                    .reverse()
                    .map((data) => (
                      <tr>
                        <td>{count++}</td>
                        <td>{data.title}</td>
                        <td>{data.content}</td>
                        <td>
                          <Button
                            onClick={() => handleEdit(data)}
                            variant="info"
                            size="sm"
                          >
                            <FaPencilAlt />
                            Edit
                          </Button>
                        </td>
                        <td>
                          <Button
                            onClick={() => deleteHandle(data._id)}
                            variant="danger"
                            size="sm"
                          >
                            <FaRegTrashAlt style={{ marginTop: "-5px" }} />
                            Delete{" "}
                          </Button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </Table>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

export default App;

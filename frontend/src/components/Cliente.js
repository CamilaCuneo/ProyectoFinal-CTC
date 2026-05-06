import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Form from 'react-bootstrap/Form';

import { useEffect, useState } from 'react';

import fetchs from '../fetchs';

import 'bootstrap/dist/css/bootstrap.min.css';

const Cliente = () => {
  const [listaClientes, setListaClientes] = useState([]);
  const [cliente, setCliente] = useState(null);

  const [idCli, setIdCli] = useState('');
  const [nomCli, setNomCli] = useState('');
  const [apellCli, setApellCli] = useState('');
  const [telefCli, setTelefCli] = useState('');
  const [mailCli, setMailCli] = useState('');

  useEffect(() => {
    fetchs.listaClientes(setListaClientes);
  }, []);

  const fillForm = (idCli) => {
    fetchs.getCliente(idCli)
      .then(data => {
        setCliente(data);
        setIdCli(data.idCli);
        setNomCli(data.nomCli);
        setApellCli(data.apellCli);
        setTelefCli(data.telefCli.toString());
        setMailCli(data.mailCli);
      })
      .catch(error => {
        console.error('Error al obtener el cliente:', error);
      });
  };

  const limpiarFormulario = () => {
    setIdCli('');
    setNomCli('');
    setApellCli('');
    setTelefCli('');
    setMailCli('');
    setCliente(null);
  };

  const validarYCrearCliente = () => {
  if (!nomCli.trim()) {
    alert("El nombre no puede estar vacío.");
    return;
  }
  if (!apellCli.trim()) {
    alert("El apellido no puede estar vacío.");
    return;
  }
  const telefonoNum = Number(telefCli);
  if (!telefCli || isNaN(telefonoNum) || telefonoNum <= 0) {
    alert("El teléfono debe ser un número válido.");
    return;
  }
  if (!mailCli.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mailCli)) {
    alert("El correo electrónico no es válido.");
    return;
  }

  if (cliente) {
    // MODO MODIFICACIÓN
    fetchs.updateCliente(idCli, nomCli, apellCli, telefonoNum, mailCli, setListaClientes);
  } else {
    // MODO CREACIÓN
    fetchs.createCliente(nomCli, apellCli, telefonoNum, mailCli, setListaClientes);
  }

  limpiarFormulario();
};


  return (
    <div className='Cliente' style={{ marginTop: "5%" }}>
      <Container>
        <Row>
          <Col>
            <Form>

              <Form.Group className="mb-3">
                <Form.Label>Nombre</Form.Label>
                <Form.Control
                  value={nomCli}
                  type="text"
                  onChange={(e) => setNomCli(e.target.value)}
                  placeholder="Nombre"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Apellido</Form.Label>
                <Form.Control
                  value={apellCli}
                  type="text"
                  onChange={(e) => setApellCli(e.target.value)}
                  placeholder="Apellido"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Teléfono</Form.Label>
                <Form.Control
                  value={telefCli}
                  type="number"
                  onChange={(e) => setTelefCli(e.target.value)}
                  placeholder="Teléfono"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  value={mailCli}
                  type="email"
                  onChange={(e) => setMailCli(e.target.value)}
                  placeholder="Email"
                />
              </Form.Group>

              <Button
                variant="primary"
                type="button"
                onClick={() => {
                  validarYCrearCliente();
                }}
                style={{ marginTop: '2.5%', width: '30%', marginLeft: '33.33%' }}
              >
                Aceptar
              </Button>
            </Form>
          </Col>

          <Col>
            <Table striped bordered hover style={{ marginTop: '2.5%' }}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Apellido</th>
                  <th>Teléfono</th>
                  <th>Email</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {listaClientes.map((cliente) => (
                  <tr key={cliente.idCli}>
                    <td>{cliente.idCli}</td>
                    <td>{cliente.nomCli}</td>
                    <td>{cliente.apellCli}</td>
                    <td>{cliente.telefCli}</td>
                    <td>{cliente.mailCli}</td>
                    <td>
                      <ButtonGroup size="sm">
                        <Button variant='danger' onClick={() => {
                          fetchs.deleteCliente(cliente.idCli, setListaClientes);
                        }}>
                          Eliminar
                        </Button>
                        <Button
                          style={{ backgroundColor: '#007BFF', color: 'white', border: 'none' }}
                          onClick={() => fillForm(cliente.idCli)}
                        >
                          Modificar
                        </Button>
                      </ButtonGroup>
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
};

export default Cliente;

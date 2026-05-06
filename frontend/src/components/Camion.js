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

const Camion = () => {
  const [listaCamion, setListaCamion] = useState([]);
  const [camion, setCamion] = useState(null);
  const [matricula, setMatricula] = useState('');
  const [empresa, setEmpresa] = useState('');

  useEffect(() => {
    fetchs.listaCamion(setListaCamion);
  }, []);

  const fillForm = (matricula) => {
    fetchs.getCamion(matricula)
      .then(data => {
        setCamion(data);
        setMatricula(data.matricula);
        setEmpresa(data.empresa);
      })
      .catch(error => {
        console.error('Error al obtener el camión:', error);
      });
  };

  const limpiarFormulario = () => {
  setMatricula('');
  setEmpresa('');
  setCamion(null);
};

  return (
    <div className='Camion' style={{ marginTop: "5%" }}>
      <Container>
        <Row>
          <Col>
            <Form>

             <Form.Group className="mb-3">
                <Form.Label>Matrícula del camión</Form.Label>
                <Form.Control
                 value={matricula}
                 type="text"
                 onChange={(e) => setMatricula(e.target.value)}
                 placeholder="Matrícula"
                 readOnly={camion !== null}
                />
             </Form.Group>
              

              <Form.Group className="mb-3">
                <Form.Label>Empresa dueña del camión</Form.Label>
                <Form.Control
                  value={empresa}
                  type="text"
                  onChange={(e) => setEmpresa(e.target.value)}
                  placeholder="Empresa"
                />
              </Form.Group>

              <Button
               variant="primary"
               type="button"
               onClick={() => {
               fetchs.createCamion(matricula, empresa, setListaCamion);
                      limpiarFormulario();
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
                  <th>Matrícula</th>
                  <th>Empresa</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {listaCamion.map((camion) => (
                  <tr key={camion.matricula}>
                    <td>{camion.matricula}</td>
                    <td>{camion.empresa}</td>
                    <td>
                      <ButtonGroup size="sm">
                        <Button variant='danger' onClick={() => {
                          fetchs.deleteCamion(camion.matricula, setListaCamion);
                        }}>
                          Eliminar
                        </Button>
                        <Button
                          style={{ backgroundColor: '#007BFF', color: 'white', border: 'none' }}
                          onClick={() => fillForm(camion.matricula)}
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

export default Camion;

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

const TipoSemilla = () => {
  const [listaTipoSemilla, setListaTipoSemilla] = useState([]);
  const [tipoSemilla, setTipoSemilla] = useState(null);
  const [idTipoSem, setIdTipoSem] = useState('');
  const [nomTipoSem, setNomTipoSem] = useState('');

  useEffect(() => {
    fetchs.listaTipoSemilla(setListaTipoSemilla);
  }, []);

  const fillForm = (idTipoSem) => {
    fetchs.getTipoSemilla(idTipoSem)
      .then(data => {
        setTipoSemilla(data);
        setIdTipoSem(data.idTipoSem);
        setNomTipoSem(data.nomTipoSem);
      })
      .catch(error => {
        console.error('Error al obtener el tipo de semilla:', error);
      });
  };

  const limpiarFormulario = () => {
  setIdTipoSem('');
  setNomTipoSem('');
  setTipoSemilla(null);
};

  return (
    <div className='Tipo de Semilla' style={{ marginTop: "5%" }}>
      <Container>
        <Row>
          <Col>
            <Form>

              <Form.Group className="mb-3">
                <Form.Label>Tipo de Semilla</Form.Label>
                <Form.Control
                  value={nomTipoSem}
                  type="text"
                  onChange={(e) => setNomTipoSem(e.target.value)}
                  placeholder="Nombre"
                />
              </Form.Group>

              <Button
               variant="primary"
               type="button"
               onClick={() => {
               fetchs.createTipoSemilla(idTipoSem, nomTipoSem, setListaTipoSemilla);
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
                  <th>Id</th>
                  <th>Nombre</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {listaTipoSemilla.map((tipoSemilla) => (
                  <tr key={tipoSemilla.idTipoSem}>
                    <td>{tipoSemilla.idTipoSem}</td>
                    <td>{tipoSemilla.nomTipoSem}</td>
                    <td>
                      <ButtonGroup size="sm">
                        <Button variant='danger' onClick={() => {
                          fetchs.deleteTipoSemilla(tipoSemilla.idTipoSem, setListaTipoSemilla);
                        }}>
                          Eliminar
                        </Button>
                        <Button
                          style={{ backgroundColor: '#007BFF', color: 'white', border: 'none' }}
                          onClick={() => fillForm(tipoSemilla.idTipoSem)}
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

export default TipoSemilla;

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

const Encargado = (props) => {
    const [listaEncargados, setListaEncargados] = useState([]);
    const [encargado, setEncargado] = useState(null);
    const [idEncarg, setIdEncarg] = useState('');
    const [nomEncarg, setNomEncarg] = useState('');
    const [apellEncarg, setApellEncarg] = useState('');
    const [ciEncarg, setCiEncarg] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
      fetchs.listaEncargados(setListaEncargados);
    }, []);

    const fillForm = (id) => {
        fetchs.getEncargado(id)
            .then(data => {
                setEncargado(data);
                setIdEncarg(data.idEncarg);
                setNomEncarg(data.nomEncarg);
                setApellEncarg(data.apellEncarg);
                setCiEncarg(data.ciEncarg ? data.ciEncarg.toString() : '');
                setPassword(data.password || '');
            })
            .catch(error => {
                console.error('Error al obtener el encargado:', error);
            });
    };

    const limpiarFormulario = () => {
        setIdEncarg('');
        setNomEncarg('');
        setApellEncarg('');
        setCiEncarg('');
        setPassword('');
        setEncargado(null);
    };

    const validarYCrearModificarEncargado = () => {
        if (!nomEncarg.trim()) {
            alert("El nombre no puede estar vacío.");
            return;
        }
        if (!apellEncarg.trim()) {
            alert("El apellido no puede estar vacío.");
            return;
        }
        if (!ciEncarg.trim() || isNaN(Number(ciEncarg))) {
            alert("La cédula debe ser un número válido.");
            return;
        }
        if (!password.trim()) {
            alert("La contraseña no puede estar vacía.");
            return;
        }

        const ciNum = Number(ciEncarg);

        if (encargado) {
            fetchs.updateEncargado(
                idEncarg,
                nomEncarg,
                apellEncarg,
                ciNum,
                password,
                setListaEncargados
            );
        } else {
            fetchs.createEncargado(
                nomEncarg,
                apellEncarg,
                ciNum,
                password,
                setListaEncargados
            );
        }

        limpiarFormulario();
    };

    return (
        <div className='Encargados' style={{ marginTop: "5%" }}>
            <Container>
                <Row>
                    <Col>
                        <Form>
                            <Form.Group className="mb-3">
                                <Form.Label>Nombre</Form.Label>
                                <Form.Control
                                    value={nomEncarg}
                                    type="text"
                                    onChange={(e) => setNomEncarg(e.target.value)}
                                    placeholder="Nombre del encargado"
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Apellido</Form.Label>
                                <Form.Control
                                    value={apellEncarg}
                                    type="text"
                                    onChange={(e) => setApellEncarg(e.target.value)}
                                    placeholder="Apellido del encargado"
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Cédula</Form.Label>
                                <Form.Control
                                    value={ciEncarg}
                                    type="text"
                                    onChange={(e) => setCiEncarg(e.target.value)}
                                    placeholder="Cédula del encargado"
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Contraseña</Form.Label>
                                <Form.Control
                                    value={password}
                                    type="password"
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Contraseña"
                                />
                            </Form.Group>

                            <Button
                                variant="primary"
                                type="button"
                                onClick={validarYCrearModificarEncargado}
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
                                    <th>Apellido</th>
                                    <th>Cédula</th>
                                    <th>Contraseña</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listaEncargados.map((encargado) => (
                                    <tr key={encargado.idEncarg}>
                                        <td>{encargado.idEncarg}</td>
                                        <td>{encargado.nomEncarg}</td>
                                        <td>{encargado.apellEncarg}</td>
                                        <td>{encargado.ciEncarg}</td>
                                        <td>{encargado.password}</td>
                                        <td>
                                            <ButtonGroup size="sm">
                                                <Button variant='danger' onClick={() => {
                                                    fetchs.deleteEncargado(encargado.idEncarg, setListaEncargados);
                                                }}>
                                                    Eliminar
                                                </Button>
                                                <Button
                                                    style={{ backgroundColor: '#007BFF', color: 'white', border: 'none' }}
                                                    onClick={() => fillForm(encargado.idEncarg)}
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

export default Encargado;

import { useState, useEffect } from 'react';
import fetchs from '../fetchs';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import 'bootstrap/dist/css/bootstrap.min.css';

const Laboratorio = (props) => {
    const [idTipoSem, setIdTipoSem] = useState("");
    const [humedad, setHumedad] = useState("");
    const [materiaExt, setMateriaExt] = useState("");
    const [granosQ, setGranosQ] = useState("");
    const [proteina, setProteina] = useState("");
    const [pH, setPH] = useState("");

    const [listaTipoSemilla, setListaTipoSemilla] = useState([]);

    const [showModal, setShowModal] = useState(false);
    const [modalMensaje, setModalMensaje] = useState("");

    useEffect(() => {
        fetchs.listaTipoSemilla(setListaTipoSemilla);
    }, []);

    const limpiarFormulario = () => {
        setIdTipoSem("");
        setHumedad("");
        setMateriaExt("");
        setGranosQ("");
        setProteina("");
        setPH("");
    };

    const handleEnviar = () => {
        const resultado = {
            idTipoSem,
            humedad,
            materiaExt,
            granosQ,
            proteina,
            pH
        };
        props.onEnviarAnalisis(resultado); // enviamos al padre
        setModalMensaje("Análisis enviado a Semilla");
        setShowModal(true);
        limpiarFormulario();
    };

    return (
        <div className='Laboratorio' style={{ marginTop: '3%', paddingBottom: '5%' }}>
            <Container>
                <h2 className="text-center mb-4">Análisis de Laboratorio</h2>
                <Card className="p-4 shadow-sm mb-5">
                    <Card.Body>
                        <Form>
                            <Row className="mb-3">
                                <Col md={12}>
                                    <Form.Label>Tipo de Semilla</Form.Label>
                                    <Form.Select 
                                        value={idTipoSem || ""} 
                                        onChange={(e) => setIdTipoSem(parseInt(e.target.value))}
                                    >
                                        <option value="">Seleccionar tipo</option>
                                        {listaTipoSemilla.map((tsem) => (
                                            <option key={tsem.idTipoSem} value={tsem.idTipoSem}>
                                                {tsem.nomTipoSem}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Col>
                            </Row>
                            <Row className="mb-3">
                                <Col md={6}>
                                    <Form.Label>Humedad</Form.Label>
                                    <Form.Control 
                                        value={humedad} 
                                        type="number" 
                                        placeholder="%" 
                                        onChange={(e) => setHumedad(e.target.value)} 
                                    />
                                </Col>
                                <Col md={6}>
                                    <Form.Label>Materia Extraña</Form.Label>
                                    <Form.Control 
                                        value={materiaExt} 
                                        type="number" 
                                        placeholder="%" 
                                        onChange={(e) => setMateriaExt(e.target.value)} 
                                    />
                                </Col>
                            </Row>
                            <Row className="mb-3">
                                <Col md={6}>
                                    <Form.Label>Granos Quebrados</Form.Label>
                                    <Form.Control 
                                        value={granosQ} 
                                        type="number" 
                                        placeholder="%" 
                                        onChange={(e) => setGranosQ(e.target.value)} 
                                    />
                                </Col>
                                <Col md={6}>
                                    <Form.Label>Proteína</Form.Label>
                                    <Form.Control 
                                        value={proteina} 
                                        type="number" 
                                        placeholder="%" 
                                        onChange={(e) => setProteina(e.target.value)} 
                                    />
                                </Col>
                            </Row>
                            <Row className="mb-3">
                                <Col md={6}>
                                    <Form.Label>pH</Form.Label>
                                    <Form.Control 
                                        value={pH} 
                                        type="number" 
                                        onChange={(e) => setPH(e.target.value)} 
                                    />
                                </Col>
                            </Row>
                            <div className="text-center">
                                <Button 
                                    variant="primary" 
                                    onClick={handleEnviar} 
                                    className="mt-3 px-5"
                                >
                                    Enviar Datos
                                </Button>
                            </div>
                        </Form>
                    </Card.Body>
                </Card>
            </Container>

            {/* Modal */}
            <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Resultado</Modal.Title>
                </Modal.Header>
                <Modal.Body><p>{modalMensaje}</p></Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>
                        Cerrar
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default Laboratorio;

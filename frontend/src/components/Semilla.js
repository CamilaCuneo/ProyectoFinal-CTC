import { useEffect, useState } from 'react';
import fetchs from '../fetchs';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import Card from 'react-bootstrap/Card';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import 'bootstrap/dist/css/bootstrap.min.css';

const Semilla = (props) => {
    const [listaSemillas, setListaSemillas] = useState(props.listaSemillas || []);
    const [listaCamion, setListaCamion] = useState([]);
    const [listaClientes, setListaClientes] = useState([]);
    const [listaTipoSemilla, setListaTipoSemilla] = useState([]);
    const [idTipoSem, setIdTipoSem] = useState("");
    const [humedad, setHumedad] = useState("");
    const [materiaExt, setMateriaExt] = useState("");
    const [granosQ, setGranosQ] = useState("");
    const [proteina, setProteina] = useState("");
    const [pH, setPH] = useState("");
    const [idCli, setIdCli] = useState(null);
    const [matricula, setMatricula] = useState("");
    const [idEncarg, setIdEncarg] = useState("");
    const [idSem, setIdSem] = useState(null);
    const [semilla, setSemilla] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [modalMensaje, setModalMensaje] = useState("");
    const [pesoBruto, setPesoBruto] = useState("");
    const [pesoTara, setPesoTara] = useState("");
    const [pesoNeto, setPesoNeto] = useState("");

    useEffect(() => {
    if (pesoBruto !== "" && pesoTara !== "") {
    const neto = parseFloat(pesoBruto) - parseFloat(pesoTara);
    setPesoNeto(!isNaN(neto) ? neto : "");
     } else {
    setPesoNeto("");
     }
    }, [pesoBruto, pesoTara]);

    useEffect(() => {
        if (props.encargado) {
            setIdEncarg(props.encargado.idEncarg);
        }
        fetchs.listaTipoSemilla(setListaTipoSemilla)
        fetchs.listaCamion(setListaCamion);
        fetchs.listaClientes(setListaClientes);
        fetchs.listSemilla(setListaSemillas);
    }, [props.encargado]);

    useEffect(() => {
    if (props.analisisLaboratorio) {
        const a = props.analisisLaboratorio;
        setIdTipoSem(a.idTipoSem);
        setHumedad(a.humedad);
        setMateriaExt(a.materiaExt);
        setGranosQ(a.granosQ);
        setProteina(a.proteina);
        setPH(a.pH);
    }
    }, [props.analisisLaboratorio]);

    const limpiarFormulario = () => {
        setIdSem(null);
        setIdTipoSem("");
        setHumedad("");
        setMateriaExt("");
        setGranosQ("");
        setProteina("");
        setPH("");
        setIdCli(null);
        setMatricula("");
        setPesoBruto(""); 
        setPesoTara(""); 
        setPesoNeto("");
        
    };

    const handleGuardar = () => {
    fetchs.createSemilla(
        idSem,
        idTipoSem,
        humedad,
        materiaExt,
        granosQ,
        proteina,
        pH,
        idCli,
        matricula,
        idEncarg,
        pesoBruto,
        pesoTara,
        pesoNeto,
        setListaSemillas, //refresca la lista
        setModalMensaje,  //muestra el mensaje
        setShowModal      //abre el modal
    );

    limpiarFormulario();
};


    const fillForm = (idSem) => {
        fetchs.getSemilla(idSem)
            .then(data => {
                setSemilla(data);
                setIdSem(data.idSem);
                setIdTipoSem(data.tipoSemilla?.idTipoSem);
                setHumedad(data.humedad);
                setMateriaExt(data.materiaExt);
                setGranosQ(data.granosQ);
                setProteina(data.proteina);
                setPH(data.pH);
                setIdCli(data.cliente?.idCli);
                setMatricula(data.camion?.matricula);
                setPesoBruto(data.pesoBruto || "");
                setPesoTara(data.pesoTara || "");
                setPesoNeto(data.pesoNeto || "");
            })
            .catch(error => {
                console.error('Error al obtener la semilla:', error);
            });
    };

    return (
        <div className='Semilla' style={{ marginTop: '3%', paddingBottom: '5%' }}>
            <Container>
                <h2 className="text-center mb-4">Ingreso de Carga</h2>
                <Card className="p-4 shadow-sm mb-5">
                    <Card.Body>
                        <Form>
                            <Row className="mb-3">
                                <Col md={6}>
                                    <Form.Label>Tipo</Form.Label>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <Form.Select value={idTipoSem || ""} onChange={(e) => setIdTipoSem(parseInt(e.target.value))}>
                                            <option value="">Seleccionar tipo de semilla</option>
                                            {listaTipoSemilla.map((tsem) => (
                                                <option key={tsem.idTipoSem} value={tsem.idTipoSem}>{tsem.nomTipoSem}</option>
                                            ))}
                                        </Form.Select>
                                    </div>
                                </Col>
                                <Col md={6}><Form.Label>Humedad</Form.Label><Form.Control value={humedad} type="number" placeholder="%" onChange={(e) => setHumedad(e.target.value)} /></Col>
                            </Row>
                            <Row className="mb-3">
                                <Col md={6}><Form.Label>Materia Extraña</Form.Label><Form.Control value={materiaExt} type="number" placeholder="%" onChange={(e) => setMateriaExt(e.target.value)} /></Col>
                                <Col md={6}><Form.Label>Granos Quebrados</Form.Label><Form.Control value={granosQ} type="number" placeholder="%" onChange={(e) => setGranosQ(e.target.value)} /></Col>
                            </Row>
                            <Row className="mb-3">
                                <Col md={6}><Form.Label>Proteína</Form.Label><Form.Control value={proteina} type="number" placeholder="%" onChange={(e) => setProteina(e.target.value)} /></Col>
                                <Col md={6}><Form.Label>pH</Form.Label><Form.Control value={pH} type="number" onChange={(e) => setPH(e.target.value)} /></Col>
                            </Row>
                            <Row className="mb-3">
                                <Col md={6}>
                                    <Form.Label>Cliente</Form.Label>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <Form.Select value={idCli || ""} onChange={(e) => setIdCli(parseInt(e.target.value))}>
                                            <option value="">Seleccionar cliente</option>
                                            {listaClientes.map((cli) => (
                                                <option key={cli.idCli} value={cli.idCli}>{cli.apellCli}</option>
                                            ))}
                                        </Form.Select>
                                        <Button variant="secondary" onClick={props.onIrACliente}>Agregar</Button>
                                    </div>
                                </Col>
                                <Col md={6}>
                                    <Form.Label>Camión</Form.Label>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <Form.Select value={matricula || ""} onChange={(e) => setMatricula(e.target.value)}>
                                            <option value="">Seleccionar camión</option>
                                            {listaCamion.map((cam) => (
                                                <option key={cam.matricula} value={cam.matricula}>{cam.matricula}</option>
                                            ))}
                                        </Form.Select>
                                        <Button variant="secondary" onClick={props.onIrACamion}>Agregar</Button>
                                    </div>
                                </Col>
                            </Row>
                            <Row className="mb-3">
                                <Col md={4}>
                                    <Form.Label>Peso Bruto</Form.Label>
                                    <Form.Control
                                    value={pesoBruto}
                                    type="number"
                                    onChange={(e) => setPesoBruto(e.target.value)}
                                    placeholder="t"
                                    />
                                </Col>
                                <Col md={4}>
                                    <Form.Label>Peso Tara</Form.Label>
                                    <Form.Control
                                    value={pesoTara}
                                    type="number"
                                    onChange={(e) => setPesoTara(e.target.value)}
                                    placeholder="t"
                                    />
                                </Col>
                                <Col md={4}>
                                    <Form.Label>Peso Neto</Form.Label>
                                    <Form.Control
                                    value={pesoNeto}
                                    type="number"
                                    readOnly
                                    />
                                </Col>
                                </Row>
                                    <div className="text-center">
                                        <Button variant="success" onClick={handleGuardar} className="mt-3 px-5">Guardar</Button>
                                    </div>
                                </Form>
                            </Card.Body>
                        </Card>
                        <h4 className="mb-3">Lista de ingresos</h4>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                    <th>Tipo</th>
                                    <th>Humedad</th>
                                    <th>Materia Ext</th>
                                    <th>Granos Q</th>
                                    <th>Proteína</th>
                                    <th>pH</th>
                                    <th>Cliente</th>
                                    <th>Camión</th>
                                    <th>Encargado</th>
                                    <th>Fecha y Hora</th>
                                    <th>Peso Bruto</th>
                                    <th>Peso Tara</th>
                                    <th>Peso Neto</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listaSemillas.map((s) => (
                                    <tr key={s.idSem}>
                                        <td>{s.tipoSemilla?.nomTipoSem || '—'}</td>
                                        <td>{s.humedad}</td>
                                        <td>{s.materiaExt}</td>
                                        <td>{s.granosQ}</td>
                                        <td>{s.proteina}</td>
                                        <td>{s.pH}</td>
                                        <td>{s.cliente?.apellCli || '—'}</td>
                                        <td>{s.camion?.matricula || '—'}</td>
                                        <td>{s.encargado?.ciEncarg || '—'}</td>
                                        <td>{s.fechaHora ? new Date(s.fechaHora).toLocaleString() : '—'}</td>
                                        <td>{s.pesoBruto}</td>
                                        <td>{s.pesoTara}</td>
                                        <td>{s.pesoNeto}</td>
                                        <td>
                                            <ButtonGroup size="sm">
                                                <Button variant="danger" onClick={() => fetchs.deleteSemilla(s.idSem, setListaSemillas)}>Eliminar</Button>
                                                <Button style={{ backgroundColor: '#007BFF', color: 'white', border: 'none' }} onClick={() => fillForm(s.idSem)}>Modificar</Button>
                                            </ButtonGroup>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </Container>
                        <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                            <Modal.Header closeButton>
                                <Modal.Title>Resultado del ingreso</Modal.Title>
                            </Modal.Header>
                            <Modal.Body><p>{modalMensaje}</p></Modal.Body>
                            <Modal.Footer>
                                <Button variant="secondary" onClick={() => setShowModal(false)}>Cerrar</Button>
                            </Modal.Footer>
                        </Modal>
                    </div>
    ); 
};

export default Semilla;


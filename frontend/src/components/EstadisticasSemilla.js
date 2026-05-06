import { useState, useEffect } from 'react';
import { Button, Container, Table, Form, Row, Col } from 'react-bootstrap';
import jsPDF from 'jspdf';
import fetchs from '../fetchs';

import 'bootstrap/dist/css/bootstrap.min.css';

const EstadisticasSemilla = () => {
    const [filtros, setFiltros] = useState({
        apellido: '',
        tipo: '',
        fechaInicio: '',
        fechaFin: ''
    });
    const [resultados, setResultados] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [timer, setTimer] = useState(null);

    const manejarCambio = (campo, valor) => {
        setFiltros(prev => ({ ...prev, [campo]: valor }));
    };

    //timer de 500ms para busqueda en tiempo real
    useEffect(() => {
        if (timer) clearTimeout(timer);

        const nuevoTimer = setTimeout(() => {
            buscar();
        }, 500);

        setTimer(nuevoTimer);
    }, [filtros]);

    const buscar = () => {
        setCargando(true);

        //modifica fechas
        const params = { ...filtros };
        if (filtros.fechaInicio) params.fechaInicio = filtros.fechaInicio + 'T00:00:00';
        if (filtros.fechaFin) params.fechaFin = filtros.fechaFin + 'T23:59:59';

        fetchs.buscarSemillas(params, setResultados);
        setCargando(false);
    };

    const limpiar = () => {
        setFiltros({ apellido: '', tipo: '', fechaInicio: '', fechaFin: '' });
        setResultados([]);
    };

    //permite exportar pdf
    const exportarPDF = () => {
        if (!resultados || resultados.length === 0) return;

        //estilos pdf
        const doc = new jsPDF();
        let y = 10;
        doc.setFontSize(14);
        doc.text('Reporte de Carga', 10, y);
        y += 8;
        doc.setFontSize(10);

        //manejo de resultados
        resultados.forEach((s, idx) => {
            if (y > 270) { //límite inferior de página
                doc.addPage();
                y = 10;
            }
            //escritura de datos
            const fecha = s.fechaHora ? new Date(s.fechaHora).toLocaleString() : '—';
            doc.text(`${idx + 1}. Cliente: ${s.cliente?.apellCli || '—'} ${s.cliente?.nomCli || ''}`, 10, y); y += 6;
            doc.text(`   Tipo: ${s.tipoSemilla?.nomTipoSem || '—'} | Fecha: ${fecha}`, 10, y); y += 6;
            doc.text(`   Humedad: ${s.humedad ?? '—'}%  Materia Ext: ${s.materiaExt ?? '—'}%  Granos Q: ${s.granosQ ?? '—'}%`, 10, y); y += 8;
        });

        doc.save('reporte_carga.pdf');
    };

    return (
        <Container style={{ marginTop: '3%' }}>
            <h3>Estadísticas de Carga</h3>

            <Row className="align-items-end g-2 mb-3">
                <Col md={3}>
                    <Form.Label>Apellido del cliente</Form.Label>
                    <Form.Control
                        placeholder="Buscar por apellido"
                        value={filtros.apellido}
                        onChange={(e) => manejarCambio('apellido', e.target.value)}
                    />
                </Col>

                <Col md={3}>
                    <Form.Label>Tipo de grano</Form.Label>
                    <Form.Control
                        placeholder="Ej: soja, maiz"
                        value={filtros.tipo}
                        onChange={(e) => manejarCambio('tipo', e.target.value)}
                    />
                </Col>

                <Col md={2}>
                    <Form.Label>Fecha inicio</Form.Label>
                    <Form.Control
                        type="date"
                        value={filtros.fechaInicio}
                        onChange={(e) => manejarCambio('fechaInicio', e.target.value)}
                    />
                </Col>

                <Col md={2}>
                    <Form.Label>Fecha fin</Form.Label>
                    <Form.Control
                        type="date"
                        value={filtros.fechaFin}
                        onChange={(e) => manejarCambio('fechaFin', e.target.value)}
                    />
                </Col>

                <Col md={2} className="d-flex gap-2">
                    <Button variant="secondary" onClick={limpiar} style={{ height: '40px' }}>Limpiar</Button>
                </Col>
            </Row>

            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Cliente</th>
                        <th>Tipo</th>
                        <th>Fecha</th>
                        <th>Humedad</th>
                        <th>Materia Ext</th>
                        <th>Granos Q</th>
                        <th>Proteína</th>
                    </tr>
                </thead>
                <tbody>
                    {resultados && resultados.length > 0 ? resultados.map((s, i) => (
                        <tr key={s.idSem}>
                            <td>{s.idSem}</td>
                            <td>{s.cliente ? `${s.cliente.apellCli || ''} ${s.cliente.nomCli || ''}` : '—'}</td>
                            <td>{s.tipoSemilla?.nomTipoSem || '—'}</td>
                            <td>{s.fechaHora ? new Date(s.fechaHora).toLocaleString() : '—'}</td>
                            <td>{s.humedad ?? '—'}%</td>
                            <td>{s.materiaExt ?? '—'}%</td>
                            <td>{s.granosQ ?? '—'}%</td>
                            <td>{s.proteina ?? '—'}%</td>
                        </tr>
                    )) : (
                        <tr><td colSpan="9" className="text-center">{cargando ? 'Buscando...' : 'No hay resultados'}</td></tr>
                    )}
                </tbody>
            </Table>

            <div className="d-flex justify-content-end gap-2">
                <Button variant="success" onClick={exportarPDF} disabled={!resultados || resultados.length === 0}>Descargar PDF</Button>
            </div>
        </Container>
    );
};

export default EstadisticasSemilla;

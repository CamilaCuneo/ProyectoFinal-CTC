import { Container, Navbar, Offcanvas, Button, ListGroup, Alert } from 'react-bootstrap';
import fetchs from './fetchs';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
import Camion from './components/Camion';
import TipoSemilla from './components/TipoSemilla';
import Cliente from './components/Cliente';
import Encargado from './components/Encargado';
import Semilla from './components/Semilla';
import LogIn from './components/LogIn';
import EstadisticasSemilla from './components/EstadisticasSemilla';
import Laboratorio from './components/Laboratorio';

function App() {
  const [showMenu, setShowMenu] = useState(false);

  const [showCamionMenu, setShowCamionMenu] = useState(false);
  const [showClienteMenu, setShowClienteMenu] = useState(false);
  const [showEncargadoMenu, setShowEncargadoMenu] = useState(false);
  const [showSemillaMenu, setShowSemillaMenu] = useState(false);
  const [showTipoSemillaMenu, setShowTipoSemillaMenu] = useState(false);
  const [showEstadisticasMenu, setShowEstadisticasMenu] = useState(false);
  const [showLaboratorioMenu, setShowLaboratorioMenu] = useState(false); 
  const [analisisLaboratorio, setAnalisisLaboratorio] = useState(null);

  const [listaCamion, setListaCamion] = useState([]);
  const [listaClientes, setListaClientes] = useState([]);
  const [listaEncargados, setListaEncargados] = useState([]);
  const [listaSemillas, setListaSemillas] = useState([]);
  const [listaTipoSemilla, setListaTipoSemilla] = useState([]);

  const [msg, setMsg] = useState(null);
  const [success, setSuccess] = useState(null);
  const [usuarioLogueado, setUsuarioLogueado] = useState(null);

  const cerrarMenus = () => {
    setShowCamionMenu(false);
    setShowClienteMenu(false);
    setShowEncargadoMenu(false);
    setShowSemillaMenu(false);
    setShowTipoSemillaMenu(false);
    setShowEstadisticasMenu(false);
    setShowLaboratorioMenu(false); 
  };

  const handleShowCamionMenu = () => { cerrarMenus(); setShowCamionMenu(true); setShowMenu(false); };
  const handleShowClienteMenu = () => { cerrarMenus(); setShowClienteMenu(true); setShowMenu(false); };
  const handleShowEncargadoMenu = () => { cerrarMenus(); setShowEncargadoMenu(true); setShowMenu(false); };
  const handleShowTipoSemillaMenu = () => { cerrarMenus(); setShowTipoSemillaMenu(true); setShowMenu(false); };
  const handleShowSemillaMenu = () => { cerrarMenus(); setShowSemillaMenu(true); setShowMenu(false); };
  const handleShowEstadisticas = () => { cerrarMenus(); setShowEstadisticasMenu(true); setShowMenu(false); };
  const handleShowLaboratorioMenu = () => { cerrarMenus(); setShowLaboratorioMenu(true); setShowMenu(false); }; 

  const handleCerrarSesion = () => {
    setUsuarioLogueado(null);
    cerrarMenus();
    setShowMenu(false);
  };

  useEffect(() => {
    fetchs.listaCamion(setListaCamion);
    fetchs.listaClientes(setListaClientes);
    fetchs.listSemilla(setListaSemillas);
    fetchs.listaEncargados(setListaEncargados);
    fetchs.listaTipoSemilla(setListaTipoSemilla);
  }, []);

  //función para recibir análisis de laboratorio
  const handleEnviarAnalisis = (analisis) => {
  setAnalisisLaboratorio(analisis);
  //opcional para abrir directamente el formulario de Semilla
  handleShowSemillaMenu();
};

  return (
    <div className="App">
      {/* título */}
      <Navbar bg="primary" variant="dark" className="px-3">
        <Container fluid>
          <Navbar.Brand className="text-white">Agropecuaria Valdense</Navbar.Brand>
          {usuarioLogueado && (
            <Button variant="light" onClick={() => setShowMenu(true)}>
              ☰
            </Button>
          )}
        </Container>
      </Navbar>

      {/* menú lateral derecho */}
      <Offcanvas placement="end" show={showMenu} onHide={() => setShowMenu(false)}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Menú</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          {!usuarioLogueado ? (
            <p className="text-muted">Debe iniciar sesión</p>
          ) : (
            <ListGroup variant="flush">
              <ListGroup.Item action onClick={handleShowSemillaMenu}>Ingresos</ListGroup.Item>
              <ListGroup.Item action onClick={handleShowEstadisticas}>Estadísticas</ListGroup.Item>
              <ListGroup.Item action onClick={handleShowLaboratorioMenu}>Laboratorio</ListGroup.Item>
              <ListGroup.Item action onClick={handleShowEncargadoMenu}>Config. de Encargados</ListGroup.Item>
              <ListGroup.Item action onClick={handleShowTipoSemillaMenu}>Config. de Tipo Sem.</ListGroup.Item>
              <ListGroup.Item action onClick={handleCerrarSesion}>Cerrar sesión</ListGroup.Item>
            </ListGroup>
          )}
        </Offcanvas.Body>
      </Offcanvas>

      {/* mensajes de alerta */}
      {success && (
        <Alert variant="success" style={{ width: "30%", margin: 'auto', marginTop: '2.5%', textAlign: "center" }}>
          {msg}
        </Alert>
      )}
      {success != null && !success && (
        <Alert variant="danger" style={{ width: "30%", margin: 'auto', marginTop: '2.5%', textAlign: "center" }}>
          {msg}
        </Alert>
      )}

      {/* contenido */}
      {!usuarioLogueado ? (
        <LogIn onLoginSuccess={(encargado) => {
          setUsuarioLogueado(encargado);
          cerrarMenus();
          setShowSemillaMenu(true);
        }} />
      ) : (
        <>
          {showCamionMenu && <Camion listaCamion={listaCamion} />}
          {showClienteMenu && <Cliente listaClientes={listaClientes} />}
          {showEncargadoMenu && <Encargado listaEncargados={listaEncargados} />}
          {showTipoSemillaMenu && <TipoSemilla listaTipoSemilla={listaTipoSemilla} />}
          {showLaboratorioMenu && (<Laboratorio onEnviarAnalisis={handleEnviarAnalisis} />)}
          {showSemillaMenu && (
            <Semilla
              listaSemillas={listaSemillas}
              onIrATipoSemilla={handleShowTipoSemillaMenu}
              onIrACamion={handleShowCamionMenu}
              onIrACliente={handleShowClienteMenu}
              encargado={usuarioLogueado}
              analisisLaboratorio={analisisLaboratorio}
            />
          )}
          {showEstadisticasMenu && <EstadisticasSemilla />}
          
        </>
      )}
    </div>
  );
}

export default App;
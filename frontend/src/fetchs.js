const BACKEND_URL = 'http://localhost:5000';

// ==== CLIENTE ====

const listaClientes = (setLista) => {
    fetch(`${BACKEND_URL}/Cliente`)
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        })
        .then(data => setLista(data))
        .catch(error => console.error('Fetch error:', error));
};

const getCliente = (idCli) =>
    fetch(`${BACKEND_URL}/Cliente/${idCli}`)
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        });

const createCliente = ( nomCli, apellCli, telefCli, mailCli, setListaClientes) => {
    console.log("Cliente enviado:", { nomCli, apellCli, telefCli, mailCli });
    fetch(`${BACKEND_URL}/Cliente`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nomCli, apellCli, telefCli: Number(telefCli), mailCli })
    })
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        })
        .then(() => listaClientes(setListaClientes))
        .catch(error => console.error('Fetch error:', error));
};

const deleteCliente = (idCli, setListaClientes) => {
    fetch(`${BACKEND_URL}/Cliente/${idCli}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
    })
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.text();
        })
        .then(() => listaClientes(setListaClientes))
        .catch(error => console.error('Fetch error:', error));
};

const updateCliente = (idCli, nomCli, apellCli, telefCli, mailCli, setListaClientes) => {
    fetch(`${BACKEND_URL}/Cliente`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idCli, nomCli, apellCli, telefCli, mailCli })
    })
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        })
        .then(() => listaClientes(setListaClientes))
        .catch(error => console.error('Fetch error en updateCliente:', error));
};



// ==== ENCARGADO ====

const listaEncargados = (setLista) => {
    fetch(`${BACKEND_URL}/Encargado`)
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        })
        .then(data => setLista(data))
        .catch(error => console.error('Fetch error:', error));
};

const getEncargado = (idEncarg) =>
    fetch(`${BACKEND_URL}/Encargado/${idEncarg}`)
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        });

const createEncargado = ( nomEncarg, apellEncarg, ciEncarg, password, setListaEncargados) => {
    fetch(`${BACKEND_URL}/Encargado`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nomEncarg, apellEncarg, ciEncarg, password })
    })
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        })
        .then(() => listaEncargados(setListaEncargados))
        .catch(error => console.error('Fetch error:', error));
};

const deleteEncargado = (idEncarg, setListaEncargados) => {
    fetch(`${BACKEND_URL}/Encargado/${idEncarg}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
    })
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.text();
        })
        .then(() => listaEncargados(setListaEncargados))
        .catch(error => console.error('Fetch error:', error));
};

const updateEncargado = (idEncarg, nomEncarg, apellEncarg, ciEncarg, password, setListaEncargados) => {
    fetch(`${BACKEND_URL}/Encargado`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idEncarg, nomEncarg, apellEncarg, ciEncarg, password, setListaEncargados })
    })
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        })
        .then(() => listaEncargados(setListaEncargados))
        .catch(error => console.error('Fetch error en updateEncargado:', error));
};


// ==== CAMION ====

const listaCamion = (setLista) => {
    fetch(`${BACKEND_URL}/Camion`)
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        })
        .then(data => setLista(data))
        .catch(error => console.error('Fetch error en listaCamion:', error));
};

const getCamion = (matricula) =>
    fetch(`${BACKEND_URL}/Camion/${matricula}`)
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        });

const createCamion = (matricula, empresa, setListaCamion) => {
    fetch(`${BACKEND_URL}/Camion`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matricula, empresa })
    })
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        })
        .then(() => listaCamion(setListaCamion))
        .catch(error => console.error('Fetch error en createCamion:', error));
};

const deleteCamion = (matricula, setListaCamion) => {
    fetch(`${BACKEND_URL}/Camion/${matricula}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
    })
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.text();
        })
        .then(() => listaCamion(setListaCamion))
        .catch(error => console.error('Fetch error en deleteCamion:', error));
};

// ==== SEMILLA ====

const listSemilla = (setLista) => {
    fetch(`${BACKEND_URL}/Semilla`)
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        })
        .then(data => setLista(data))
        .catch(error => console.error('Fetch error:', error));
};

const getSemilla = (idSem) =>
    fetch(`${BACKEND_URL}/Semilla/${idSem}`)
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        });

const createSemilla = (
    idSem, idTipoSem, humedad, materiaExt, granosQ, proteina, pH,
    idCli, matricula, idEncarg, pesoBruto, pesoTara, pesoNeto,
    setListaSemillas, setModalMensaje, setShowModal
) => {
    fetch(`${BACKEND_URL}/Semilla`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            idSem, humedad, materiaExt, granosQ, proteina, pH,
            tipoSemilla: idTipoSem ? { idTipoSem } : null,
            cliente: idCli ? { idCli } : null,
            camion: matricula ? { matricula } : null,
            encargado: idEncarg ? { idEncarg } : null,
            pesoBruto,
            pesoTara,
            pesoNeto
        })
    })
    .then(async response => {
        const text = await response.text();
        if (!response.ok) {
            setModalMensaje(text);
            setShowModal(true);
            throw new Error(text);
        } else {
            setModalMensaje(text);
            setShowModal(true);
            // 👇 refrescamos lista directamente
            fetch(`${BACKEND_URL}/Semilla`)
                .then(res => res.json())
                .then(lista => setListaSemillas(lista));
        }
    })
    .catch(error => console.error('Fetch error:', error));
};

const deleteSemilla = (idSem, setListaSemillas) => {
    fetch(`${BACKEND_URL}/Semilla/${idSem}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
    })
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.text();
        })
        .then(() => listSemilla(setListaSemillas))
        .catch(error => console.error('Fetch error:', error));
};

const buscarSemillas = (filtros, setResultados) => {
    const params = new URLSearchParams();
    if (filtros.apellido) params.append('apellido', filtros.apellido);
    if (filtros.tipo) params.append('tipo', filtros.tipo);
    if (filtros.fechaInicio) params.append('fechaInicio', filtros.fechaInicio);
    if (filtros.fechaFin) params.append('fechaFin', filtros.fechaFin);

    fetch(`${BACKEND_URL}/Semilla/buscar?${params.toString()}`)
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        })
        .then(data => setResultados(data))
        .catch(error => console.error('Fetch error en buscarSemillas:', error));
};


//========LOGIN==========

const loginEncargado = async (ciEncarg, password) => {
    try {
        const response = await fetch("http://localhost:5000/Encargado/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ciEncarg: Number(ciEncarg), 
                password: password
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText);
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error("Error en login:", error.message);
        throw error;
    }
};


// ==== TIPOSEMILLA ====

const listaTipoSemilla = (setLista) => {
    fetch(`${BACKEND_URL}/TipoSemilla`)
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        })
        .then(data => setLista(data))
        .catch(error => console.error('Fetch error en listaTipoSemilla:', error));
};

const getTipoSemilla = (idTipoSem) =>
    fetch(`${BACKEND_URL}/TipoSemilla/${idTipoSem}`)
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        });

const createTipoSemilla = (idTipoSem, nomTipoSem, setListaTipoSemilla) => {
    fetch(`${BACKEND_URL}/TipoSemilla`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idTipoSem, nomTipoSem })
    })
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.json();
        })
        .then(() => listaTipoSemilla(setListaTipoSemilla))
        .catch(error => console.error('Fetch error en createTipoSemilla:', error));
};

const deleteTipoSemilla = (idTipoSem, setListaTipoSemilla) => {
    fetch(`${BACKEND_URL}/TipoSemilla/${idTipoSem}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
    })
        .then(response => {
            if (!response.ok) throw new Error(`Error ${response.status}`);
            return response.text();
        })
        .then(() => listaTipoSemilla(setListaTipoSemilla))
        .catch(error => console.error('Fetch error en deleteTipoSemilla:', error));
};


// ==== EXPORT ====

export default {
    loginEncargado,

    listaClientes,
    deleteCliente,
    createCliente,
    getCliente,
    updateCliente,

    listaEncargados,
    deleteEncargado,
    createEncargado,
    getEncargado,
    updateEncargado,

    listaCamion,
    deleteCamion,
    createCamion,
    getCamion,

    listSemilla,
    deleteSemilla,
    createSemilla,
    getSemilla,

    listaTipoSemilla,
    deleteTipoSemilla,
    createTipoSemilla,
    getTipoSemilla,
    buscarSemillas
};

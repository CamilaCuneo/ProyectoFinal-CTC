import { useState } from 'react';
import fetchs from '../fetchs';
import '../App.css';

const LogIn = ({ onLoginSuccess }) => {
    const [ci, setCi] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async () => {
        try {
            const encargado = await fetchs.loginEncargado(Number(ci), password);
            onLoginSuccess(encargado);
        } catch (err) {
            setError("Cédula o contraseña incorrecta");
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                
                <h2 className="login-title">Inicia sesión</h2>

                {error && <p className="error">{error}</p>}

                <input
                    type="text"
                    placeholder="Cédula"
                    value={ci}
                    onChange={e => setCi(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />

                <button onClick={handleLogin}>
                    Ingresar
                </button>
            </div>
        </div>
    );
};

export default LogIn;
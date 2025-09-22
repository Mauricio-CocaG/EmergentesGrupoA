import { useContext, useEffect, useState } from 'react';
import Logo from '@/assets/logo.png';
import './Login.css';
import Error from '@/components/Error';
import Loading from '@/components/Loading';
import { StoreContext } from '@/context/store';
import { Navigate } from 'react-router-dom';
import client from '@/api';

function Login() {
    const store = useContext(StoreContext);
    const [username, set_username] = useState('');
    const [password, set_password] = useState('');
    const [errors, setErrors] = useState([]);
    const [loginSuccess, set_loginSuccess] = useState(false);
    const [oauthLogin, set_oauthLogin] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        if (!username) return setErrors(["Por favor ingrese su nombre de usuario"]);
        if (!password) return setErrors(["Por favor ingrese la contraseña"]);

        store.setLoading(true);
        client.post("/user/login", { username, password })
            .then(r => store.login(r.data))
            .catch(e => {
                store.setLoading(false);
                const msg = e?.response?.data?.message || "Error de autenticación";
                store.showErrors([msg]);
                setErrors([msg]);
            });
    }

    useEffect(() => {
        if (store.user) {
            store.setLoading(false);
            set_loginSuccess(true);
        }
    }, [store.user]);

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const encodedUserData = urlParams.get('user');
        const encodedToken = urlParams.get('token');

        if (encodedUserData && encodedToken) {
            set_oauthLogin(true);
            const user = JSON.parse(atob(encodedUserData));
            const token = atob(encodedToken);
            set_username(user.username);
            store.setLoading(true);
            setTimeout(() => {
                store.login({ user, token });
            }, 1500);
        }
    }, []);

    if (loginSuccess) return <Navigate to="/dashboard/laboratorio/list" />;

    return (
        <>
            {store.loading && <Loading />}
            <div className="login-wrapper">
                <div className="login-box">
                    <div className="login-left">
                        <img src={Logo} alt="SEDES Cochabamba" className="sedes-logo" />
                        <h2 className="welcome-title">BIENVENIDO</h2>
                        <p className="welcome-text">Por favor ingresa tus credenciales para continuar.</p>
                    </div>

                    <div className="login-right">
                        <h2 className="login-title">INICIAR SESIÓN</h2>
                        <Error title="CREDENCIALES INVÁLIDAS" errors={errors} />
                        <form onSubmit={handleSubmit} className="login-form">
                            <div className="form-group">
                                <label htmlFor="username">Nombre de Usuario</label>
                                <input
                                    type="text"
                                    id="username"
                                    value={username}
                                    onChange={e => set_username(e.target.value)}
                                    className="input"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="password">Contraseña</label>
                                <input
                                    type="password"
                                    id="password"
                                    value={password}
                                    onChange={e => set_password(e.target.value)}
                                    className="input"
                                />
                            </div>
                            <button type="submit" className="login-button">
                                Ingresar
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Login;

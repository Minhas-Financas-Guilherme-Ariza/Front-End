import React, { useState, useEffect } from "react";

import AuthService from "../app/services/authService";
import jwt from 'jsonwebtoken'

export const AuthContext = React.createContext() 
export const AuthConsumer = AuthContext.Consumer

const AuthProvider = AuthContext.Provider

const ProvedorAutenticacao = ({ children }) => {
    const [usuarioAutenticado, setUsuarioAutenticado] = useState(null);
    const [isAutenticado, setIsAutenticado] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const iniciarSessao = (tokenDTO) => {
        const token = tokenDTO.token;
        const claims = jwt.decode(token);
        const usuario = {
            id: claims.userid,
            nome: claims.nome
        };
        AuthService.logar(usuario, token);
        setIsAutenticado(true);
        setUsuarioAutenticado(usuario);
    };

    const encerrarSessao = () => {
        AuthService.removerUsuarioAutenticado();
        setIsAutenticado(false);
        setUsuarioAutenticado(null);
    };

    useEffect(() => {
        const carregarUsuario = async () => {
            const isAutenticado = AuthService.isUsuarioAutenticado();
            if (isAutenticado) {
                const usuario = await AuthService.refreshSession();
                setIsAutenticado(true);
                setUsuarioAutenticado(usuario);
            }
            setIsLoading(false);
        };

        carregarUsuario();
    }, []);

    if (isLoading) {
        return null;
    }

    const contexto = {
        usuarioAutenticado: usuarioAutenticado,
        isAutenticado: isAutenticado,
        iniciarSessao: iniciarSessao,
        encerrarSessao: encerrarSessao
    };

    return (
        <AuthProvider value={contexto}>
            {children}
        </AuthProvider>
    );
};

export default ProvedorAutenticacao;
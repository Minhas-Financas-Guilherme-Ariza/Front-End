import React from "react";

import UsuarioService from "../app/services/usuarioService";

import {withRouter} from 'react-router-dom'

import { AuthContext } from "../main/provedorAutenticacao";

import cartaoIcone from "../svgs/Cartao.svg"
import usuarioIcone from "../svgs/Usuarios.svg"

class Home extends React.Component {

    state = {
        saldoTotal: 0,
        saldoDoMes: 0,

    }

    constructor(){
        super()
        this.usuarioService = new UsuarioService();
    }

    componentDidMount(){
        const usuarioLogado = this.context.usuarioAutenticado
        this.usuarioService
            .obterSaldoPorUsuario(usuarioLogado.id)
            .then( response => {
                this.setState({ saldoTotal: response.data.saldoTotal})
                this.setState({ saldoMes: response.data.saldoMes})
            }).catch(error => {
                console.error(error.response)
            });
    }

    render() {
        return (
            <div className="jumbotron">
                <h1 className="display-3">Bem vindo!</h1>
                <p className="lead">Esse é seu sistema de finanças.</p>
                <p className="lead">Seu saldo total atual é de R$ {this.state.saldoTotal}</p>
                <p className="lead">Seu saldo para o mês atual é de R$ {this.state.saldoMes}</p>

                <hr className="my-4"/>
                    <p>E essa é sua área administrativa, utilize um dos menus ou botões abaixo para navegar pelo sistema.</p>
                    <p className="lead">
                        <a 
                        className="btn btn-secondary btn-lg" 
                        href="/cadastro-usuarios" 
                        role="button">
                        <img src={usuarioIcone} alt="Ícone usuário"/>
                        Cadastrar Usuário
                        </a>
                        <a 
                        className="btn btn-info btn-lg" 
                        href="/cadastro-lancamentos" 
                        role="button">
                        <img src={cartaoIcone} alt="Ícone cartão"/>
                        Cadastrar Lançamento
                        </a>
                    </p>
            </div>
        )
    }

}

Home.contextType = AuthContext

export default withRouter( Home )
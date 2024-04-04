import React, {useState, useContext, useEffect} from "react"
import UsuarioService from "../app/services/usuarioService"
import {withRouter} from 'react-router-dom'
import { AuthContext } from "../main/provedorAutenticacao"
import Cartao from "../icons/Cartao.svg"
import Usuarios from "../icons/Usuarios.svg"

function Home () {
    const [ saldoTotal, setSaldoTotal] = useState(0)
    const [ saldoMes, setSaldoMes] = useState(0)
    const usuarioService = new UsuarioService()
    const authContext = useContext(AuthContext)

    useEffect(() => {
        const formatter = new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          });
        const usuarioLogado = authContext.usuarioAutenticado
        usuarioService
         .obterSaldoPorUsuario(usuarioLogado.id)
         .then( response => {
                setSaldoTotal(formatter.format(response.data.saldoTotal))
                setSaldoMes(formatter.format(response.data.saldoMes))
            }).catch(error => {
                console.error(error.response)
            })
    })


    return (
        <div className="jumbotron">
            <h1 className="display-3">Bem vindo!</h1>
            <p className="lead">Esse é seu sistema de finanças.</p>
            <p className="lead">Seu saldo total atual é de {saldoTotal}</p>
            <p className="lead">Seu saldo para o mês atual é de {saldoMes}</p>
            <hr className="my-4"/>
                <p>E essa é sua área administrativa, utilize um dos menus ou botões abaixo para navegar pelo sistema.</p>
                <p className="lead">
                    <a 
                    className="btn btn-secondary btn-lg" 
                    href="/guilherme/cadastro-usuarios" 
                    role="button">
                    <img src={Usuarios} alt="Ícone usuário"/>
                    Cadastrar Usuário
                    </a>
                    <a 
                    className="btn btn-info btn-lg" 
                    href="/guilherme/cadastro-lancamentos" 
                    role="button">
                    <img src={Cartao} alt="Ícone cartão"/>
                    Cadastrar Lançamento
                    </a>
                </p>
        </div>
    )
}
export default withRouter( Home )
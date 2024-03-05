import React from 'react'
import Card from '../components/card'
import FormGroup from '../components/form-group'
import { withRouter } from 'react-router-dom'

import UsuarioService from '../app/services/usuarioService'

import { mensagemErro, mensagemSucesso } from '../components/toastr'


class CadastroUsuario extends React.Component {

    state = {
        nome: "",
        email: "",
        senha: "",
        senhaRepeticao: ""
    }

    constructor() {
        super();
        this.service = new UsuarioService();
    }


    cadastrar = () => {

        const { nome, email, senha, senhaRepeticao, } = this.state

        const usuario = {
            nome, email, senha, senhaRepeticao
        }

        try {
            this.service.validar(usuario)
        } catch (erro) {
            const msgs = erro.mensagens
            msgs.forEach(msg => mensagemErro(msg))
            return false
        }

        this.service.salvar(usuario).then(() => {
            mensagemSucesso('Usuário cadastrado com sucesso! Faça o login para acessar o sistema.')
            this.props.history.push("/login")
        }).catch(error => {
            mensagemErro(error.response.data)
        })


    }

    cancelar = () => {
        this.props.history.push("/login")
    }


    render() {
        return (
            <div className='container'>
                <Card title="Cadastro de Usuário">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="bs-component">
                                <FormGroup label="Nome: *" htmlFor="inputNome">
                                    <input type='text'
                                        id='inputNome'
                                        className='form-control'
                                        name='nome'
                                        onChange={e => this.setState({ nome: e.target.value })} />
                                </FormGroup>
                                <FormGroup label="Email: *" htmlFor="inputEmail">
                                    <input type='email'
                                        id='inputEmail'
                                        className='form-control'
                                        name='email'
                                        onChange={e => this.setState({ email: e.target.value })} />
                                </FormGroup>
                                <FormGroup label="Senha: *" htmlFor="inputSenha">
                                    <input type='password'
                                        id='inputSenha'
                                        className='form-control'
                                        name='senha'
                                        onChange={e => this.setState({ senha: e.target.value })} />
                                </FormGroup>
                                <FormGroup label="Repita a Senha: *" htmlFor="inputRepita">
                                    <input type='password'
                                        id='inputRepitaSenha'
                                        className='form-control'
                                        name='senha'
                                        onChange={e => this.setState({ senhaRepeticao: e.target.value })} />
                                </FormGroup>


                                <div className='d-flex align-items-center'>

                                    <div className='mr-auto text-dark'> <small> *Preenchimento obrigatório </small></div>

                                    <div className='p-2 '>
                                        <button onClick={this.cadastrar} type="button" className='btn btn-secondary'>
                                            <div className='d-flex  justify-content-center align-items-center'>
                                                <i className="pi pi-trash"></i>
                                                Salvar
                                            </div>
                                        </button>
                                        <button onClick={this.cancelar} type="button" className='btn btn-info '>
                                            <div className='d-flex align-items-center justify-content-center'>
                                                <i className="pi pi-plus" style={{fontSize: '1.2rem'}}></i>
                                                Cancelar
                                            </div>
                                        </button>
                                    </div>

                                </div>

                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        )
    }

}
export default withRouter(CadastroUsuario)
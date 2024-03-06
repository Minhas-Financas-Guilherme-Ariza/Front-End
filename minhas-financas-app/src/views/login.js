import React from 'react'
import Card from '../components/card'
import FormGroup from '../components/form-group';

import { withRouter } from 'react-router-dom'

import UsuarioService from '../app/services/usuarioService';

import { mensagemErro } from '../components/toastr'

import { AuthContext } from '../main/provedorAutenticacao'

class Login extends React.Component {

    state = {
        email: '',
        senha: '',

        erroStyleInput: {border: ''},
        
    }

    constructor() {
        super();
        this.service = new UsuarioService();
    }

    entrar = () => {
        this.service.autenticar({
            email: this.state.email,
            senha: this.state.senha
        }).then(response => {
            this.context.iniciarSessao(response.data)
            this.setState({ erroStyleInput: {border: ''} })
            this.props.history.push('/home')
        }).catch(erro => {
            this.setState({ erroStyleInput: {border: '1px solid red'} })
            mensagemErro(erro.response.data)
        })
    }



    prepareCadastrar = () => {
        this.props.history.push("/cadastro-usuarios")
    }

    render() {

        return (

            <div className='col-md-6' style={{ position: 'relative', left: '300px' }}>
                <div className='bs-docs-section'>
                    <Card title="Login">
                        <div className='row'>
                            <span>{this.state.mensagemErro}</span>
                        </div>
                        <div className='row'>
                            <div className='col-lg-12'>
                                <div className='bs-component'>
                                    <fieldset>
                                        <FormGroup label="*E-mail:" htmlFor="exampleInputEmail1">
                                            <input 
                                                style={this.state.erroStyleInput}
                                                type='email'
                                                value={this.state.email}
                                                onChange={e => this.setState({ email: e.target.value })}
                                                className="form-control"
                                                id='exampleInputEmail1'
                                                aria-describedby='emailHelp'
                                                placeholder="Digite o Email" />
                                        </FormGroup>
                                        <FormGroup label="*Senha:" htmlFor="exampleInputPassword1">
                                            <input 
                                                style={this.state.erroStyleInput}
                                                type='password'
                                                value={this.state.senha}
                                                onChange={e => this.setState({ senha: e.target.value })}
                                                className="form-control"
                                                id='exampleInputPassword1'
                                                aria-describedby='passwordHelp'
                                                placeholder='Password' 
                                            />
                                        </FormGroup>


                                        <div className='d-flex align-items-center'>

                                            <div className='mr-auto text-dark'> <small> *Preenchimento obrigatório </small></div>

                                            <div className='p-2'>
                                                <button onClick={this.entrar} className='btn btn-info'>
                                                    Entrar
                                                </button>
                                                <button onClick={this.prepareCadastrar} className='btn btn-secondary'>
                                                    Cadastrar
                                                </button>
                                            </div>

                                        </div>

                                    </fieldset>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        )

    }

}

Login.contextType = AuthContext

export default withRouter(Login)
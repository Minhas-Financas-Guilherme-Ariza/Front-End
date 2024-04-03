import React, { useState, useContext} from 'react'
import Card from '../components/card'
import FormGroup from '../components/form-group'
import { withRouter } from 'react-router-dom'
import UsuarioService from '../app/services/usuarioService'
import { mensagemErro } from '../components/toastr'
import { AuthContext } from '../main/provedorAutenticacao'
function Login(props) {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [erroStyleInput, setErroStyleInput] = useState({border: ''})
    const authContext = useContext(AuthContext)
    const service = new UsuarioService()

   const entrar = () => {
        service.autenticar({
            email: email,
            senha: senha
        }).then(response => {
            authContext.iniciarSessao(response.data)
            setErroStyleInput({border: ''}) 
            props.history.push('/guilherme/home')
        }).catch(erro => {
            setErroStyleInput({border: '1px solid red'})
            mensagemErro(erro.response.data)
        })
    }

    const prepareCadastrar = () => {
        props.history.push("/guilherme/cadastro-usuarios")
    }

    return (
        <div className='col-md-6' style={{ position: 'relative', left: '300px' }}>
            <div className='bs-docs-section'>
                <Card title="Login">
                    <div className='row'>
                        <span>{mensagemErro}</span>
                    </div>
                    <div className='row'>
                        <div className='col-lg-12'>
                            <div className='bs-component'>
                                <fieldset>
                                    <FormGroup label="*E-mail:" htmlFor="exampleInputEmail1">
                                        <input 
                                            style={erroStyleInput}
                                            type='email'
                                            value={email}
                                            onChange={e => setEmail(e.target.value)}
                                            className="form-control"
                                            id='exampleInputEmail1'
                                            aria-describedby='emailHelp'
                                            placeholder="Digite o Email" />
                                    </FormGroup>
                                    <FormGroup label="*Senha:" htmlFor="exampleInputPassword1">
                                        <input 
                                            style={erroStyleInput}
                                            type='password'
                                            value={senha}
                                            onChange={e => setSenha(e.target.value)}
                                            className="form-control"
                                            id='exampleInputPassword1'
                                            aria-describedby='passwordHelp'
                                            placeholder='Password' 
                                        />
                                    </FormGroup>
                                    <div className='d-flex align-items-center'>
                                        <div className='mr-auto text-dark'> <small> *Preenchimento obrigatório </small></div>
                                        <div className='p-2'>
                                            <button onClick={entrar} className='btn btn-info'>
                                                Entrar
                                            </button>
                                            <button onClick={prepareCadastrar} className='btn btn-secondary'>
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
export default withRouter(Login)
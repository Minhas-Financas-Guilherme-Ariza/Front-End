import React, {useState} from 'react'
import Card from '../components/card'
import FormGroup from '../components/form-group'
import { withRouter } from 'react-router-dom'
import UsuarioService from '../app/services/usuarioService'
import { mensagemErro, mensagemSucesso } from '../components/toastr'
import LocalStorageService from "../app/services/localstorageService"

import Plus from "../icons/plus.svg"
import Lixo from "../icons/Trash.svg"

function CadastroUsuario (props) {
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [senhaRepeticao, setSenhaRepeticao] = useState("")
    const service = new UsuarioService()

    const usuarioLogado = LocalStorageService.obterItem('_usuario_logado')

    const cadastrar = () => {
        const usuario = {
            nome, email, senha, senhaRepeticao
        }
        try {
            service.validar(usuario)
        } catch (erro) {
            const msgs = erro.mensagens
            msgs.forEach(msg => mensagemErro(msg))
            return false
        }
        service.salvar(usuario).then(() => {
            mensagemSucesso('Usuário cadastrado com sucesso! Faça o login para acessar o sistema.')
            props.history.push("/login")
        }).catch(error => {
            mensagemErro(error.response.data)
        })
    }
    const cancelar = () => {
        if(usuarioLogado){
            props.history.push("/home")
        }else{
            props.history.push("/login")
        }
    }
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
                                    onChange={e => setNome(e.target.value)} />
                            </FormGroup>
                            <FormGroup label="Email: *" htmlFor="inputEmail">
                                <input type='email'
                                    id='inputEmail'
                                    className='form-control'
                                    name='email'
                                    onChange={e => setEmail(e.target.value)} />
                            </FormGroup>
                            <FormGroup label="Senha: *" htmlFor="inputSenha">
                                <input type='password'
                                    id='inputSenha'
                                    className='form-control'
                                    name='senha'
                                    onChange={e => setSenha(e.target.value )} />
                            </FormGroup>
                            <FormGroup label="Repita a Senha: *" htmlFor="inputRepita">
                                <input type='password'
                                    id='inputRepitaSenha'
                                    className='form-control'
                                    name='senha'
                                    onChange={e => setSenhaRepeticao(e.target.value )} />
                            </FormGroup>

                            <div className='d-flex align-items-center'>
                                <div className='mr-auto text-dark'> <small> *Preenchimento obrigatório </small></div>
                                <div className='p-2 '>
                                    <button onClick={cancelar} type="button" className='btn btn-secondary'>
                                        <div className='d-flex  justify-content-center align-items-center'>
                                            <img src={Lixo} alt="Ícone de lixo" className='mr-1'/>
                                            Cancelar
                                        </div>
                                    </button>
                                    <button onClick={cadastrar} type="button" className='btn btn-info '>
                                        <div className='d-flex align-items-center justify-content-center'>
                                            <img src={Plus} alt="Sinal de soma" className='mr-1'/>
                                            Salvar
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
export default withRouter(CadastroUsuario)
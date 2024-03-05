import React from "react";

import { withRouter } from "react-router-dom";

import Card from "../../components/card";
import FormGroup from "../../components/form-group";
import SelectMenu from "../../components/selectMenu";

import LancamentoService from "../../app/services/lancamentoService";
import CategoriaService from "../../app/services/categoriaService";

import * as messages from '../../components/toastr'

import LocalStorageService from "../../app/services/localstorageService";

class CadastroLancamentos extends React.Component {

    state = {
        id: null,
        descricao: '',
        valor: '',
        mes: '',
        ano: '',
        tipo: '',
        status: '',
        categoria: {},
        usuario: null,
        atualizando: false,

        categorias: []

    }

    constructor() {
        super()
        this.service = new LancamentoService()
        this.serviceCategoria = new CategoriaService()
    }

    componentDidMount(){
        const params = this.props.match.params
        if(params.id){
            this.service
                .obterPorId(params.id)
                .then(response => {
                    this.setState({...response.data, atualizando: true})
                }).catch(error => {
                    messages.mensagemErro(error.response.data)
                })
        }

        this.serviceCategoria
        .obterTodasCategorias()
        .then(response => {
            this.setState({ categorias: response.data })
        }).catch(error => {
            messages.mensagemErro(error.response.data)
        })
    }

    submit = () => {
        const usuarioLogado = LocalStorageService.obterItem('_usuario_logado')
        const { descricao, valor, mes, ano, tipo, categoria } = this.state
        const lancamento = {
            descricao,
            valor,
            mes,
            ano,
            tipo,
            usuario: usuarioLogado.id,
            categoria
        }

            
        try {
            this.service.validar(lancamento)
        }
        catch (erro) {
            const mensagens = erro.mensagens
            mensagens.forEach(msg => messages.mensagemErro(msg))
            return false
        }

        this.service
            .salvar(lancamento)
            .then(() => {
                this.props.history.push('/consulta-lancamentos')
                messages.mensagemSucesso('Lançamento cadastrado com sucesso!')
            }).catch(error => {
                messages.mensagemErro(error.response.data)
            })
        
    }

    atualizar = () => {

        const { descricao, valor, mes, ano, tipo, id, usuario, status, categoria } = this.state

        const lancamento = {
            descricao,
            valor,
            mes,
            ano,
            tipo,
            id,
            usuario,
            status,
            categoria
           
        }

        this.service
            .atualizar(lancamento)
            .then(() => {
                this.props.history.push('/consulta-lancamentos')
                messages.mensagemSucesso('Lançamento cadastrado com sucesso!')
            }).catch(error => {
                messages.mensagemErro(error.response.data)
            })
        

    }

    handleChange = (event) => {
        const value = event.target.value
        const name = event.target.name

        this.setState({ [name]: value })

    }


    render(){

        const tipos = this.service.obterListaTipos()
        const meses = this.service.obterListaMeses()

        let categoriasLista = []
        categoriasLista.push({ value: null, label: "Selecione..." })
        this.state.categorias.map((categorias) => {
            categoriasLista.push({ value: categorias.id, label: categorias.descricao })

        })

        return (
            <Card title={this.state.atualizando ? 'Atualização de Lançamento' : 'Cadastro de Lançamento'}>
                <div className="row">
                    <div className="col-md-12">
                        <FormGroup id="inputDescricao" label="Descrição: *">
                            <input id="inputDescricao"
                                type="text"
                                name="descricao"
                                className="form-control"
                                value={this.state.descricao}
                                onChange={this.handleChange} />
                        </FormGroup>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-6">
                        <FormGroup id="inputAno" label="Ano: *">
                            <input id="inputAno"
                                type="text"
                                name="ano"
                                className="form-control"
                                value={this.state.ano}
                                onChange={this.handleChange} />
                        </FormGroup>
                    </div>
                    <div className="col-md-6">
                        <FormGroup id="inputMes" label="Mes: *">
                            <SelectMenu id="inputMes"
                                lista={meses}
                                name="mes"
                                value={this.state.mes}
                                onChange={this.handleChange}
                                className="form-control" />
                        </FormGroup>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-4">
                        <FormGroup id="inputValor" label="Valor: *">
                            <input
                                id="inputValor"
                                type="text"
                                className="form-control"
                                name="valor"
                                value={this.state.valor}
                                onChange={this.handleChange} />
                        </FormGroup>
                    </div>
                    <div className="col-md-4">
                        <FormGroup id="inputTipo" label="Tipo: *">
                            <SelectMenu
                                id="inputTipo"
                                lista={tipos}
                                className="form-control"
                                name="tipo"
                                value={this.state.tipo}
                                onChange={this.handleChange} />
                        </FormGroup>
                    </div>
                    <div className="col-md-4">
                        <FormGroup id="inputStatus" label="Status: *">
                            <input
                                id="inputStatus"
                                type="text"
                                className="form-control"
                                disabled 
                                name="status"
                                placeholder="PENDENTE"
                                value={this.state.status} 
                                onChange={this.handleChange}/>
                        </FormGroup>
                    </div>
                    <div className="col-md-12">
                        <FormGroup id="inputCategoria" label="Categoria: *">
                        <SelectMenu
                                id="inputCategoria"
                                lista={categoriasLista}
                                className="form-control"
                                name="categoria"
                                value={this.state.categoria}
                                onChange={this.handleChange} />
                        </FormGroup>
                    </div>

                    <div className="container">

                        {this.state.atualizando ?(
                            <button onClick={this.atualizar} className="btn btn-success"> <i className="pi pi-refresh"></i> Atualizar</button>
                        ) : (
                            <button onClick={this.submit} className="btn btn-success"> <i className="pi pi-save"></i> Salvar</button>
                        )}

                        <button onClick={ e => this.props.history.push('/consulta-lancamentos')} className="btn btn-danger"> <i className="pi pi-times"></i> Cancelar</button>
                    </div>


                </div>
            </Card>
        )
    }
}

export default withRouter(CadastroLancamentos)
import React from "react";

import { withRouter } from "react-router-dom"

import Card from "../../components/card";
import FormGroup from "../../components/form-group";

import SelectMenu from "../../components/selectMenu";

import LancamentosTable from "./lancamentosTable";

import LancamentoService from "../../app/services/lancamentoService";

import CategoriaService from "../../app/services/categoriaService";

import LocalStorageService from "../../app/services/localstorageService";
import * as messages from "../../components/toastr"

import { Dialog } from 'primereact/dialog'

import { Button } from 'primereact/button'

import download from '../../svgs/Download.svg'


import map from '../../svgs/Map.svg'
import plusCircle from '../../svgs/Plus circle.svg'
import selectFile from '../../svgs/SelectFile.svg'
import xCancelar from '../../svgs/X.svg'
import upload from '../../svgs/Upload.svg'



class ConsultaLancamentos extends React.Component {

    state = {
        ano: '',
        mes: '',
        tipo: '',
        descricao: '',
        status: '',
        id_categoria: '',
        latitude: '',
        longitude: '',
        showConfirmDialog: false,
        showUploadDialog: false,
        showCadastrarCategoriaDialog: false,
        lancamentoDeletar: {},
        lancamentos: [],
        categorias: []

    }

    constructor() {
        super();
        this.service = new LancamentoService();
        this.serviceCategoria = new CategoriaService();
    }

    componentDidMount() {
        this.serviceCategoria
            .obterTodasCategorias()
            .then(response => {
                this.setState({ categorias: response.data })
            }).catch(error => {
                messages.mensagemErro(error.response.data)
            })
    }


    buscar = () => {

        if (!this.state.ano) {
            messages.mensagemErro('O preenchimento do campo ano é obrigatório.')
            return false
        }

        const usuarioLogado = LocalStorageService.obterItem('_usuario_logado')


        const lancamentoFiltro = {
            ano: this.state.ano,
            mes: this.state.mes,
            tipo: this.state.tipo,
            descricao: this.state.descricao,
            status: this.state.status,
            id_categoria: this.state.id_categoria,
            latitude: this.state.latitude,
            longitude: this.state.longitude,
            usuario: usuarioLogado.id
        }

        this.service
            .consultar(lancamentoFiltro)
            .then(resposta => {
                const lista = resposta.data
                if (lista.length < 1) {
                    messages.mensagemAlert("Nenhum resultado encontrado")
                }
                this.setState({ lancamentos: lista })
            }).catch(error => {
                console.log(error)
            })

    }

    editar = (id) => {
        this.props.history.push(`/cadastro-lancamentos/${id}`)
    }

    abrirConfirmacao = (lancamento) => {
        this.setState({ showConfirmDialog: true, lancamentoDeletar: lancamento })
    }

    cancelarDelecao = () => {
        this.setState({ showConfirmDialog: false, lancamentoDeletar: {} })
    }

    abrirUpload = () => {
        this.setState({ showUploadDialog: true })
    }

    fecharUpload = () => {
        this.setState({ showUploadDialog: false })
    }

    abrirCadastrarCategoria = () => {
        this.setState({ showCadastrarCategoriaDialog: true })
    }

    fecharCadastrarCategoria = () => {
        this.setState({ showCadastrarCategoriaDialog: false })
    }

    deletar = () => {
        this.service
            .deletar(this.state.lancamentoDeletar.id)
            .then(response => {
                const lancamentos = this.state.lancamentos
                const index = lancamentos.indexOf(this.state.lancamentoDeletar)
                lancamentos.splice(index, 1)
                this.setState({ lancamentos: lancamentos, showConfirmDialog: false })
                messages.mensagemSucesso('Lançamento deletado com sucesso!')
            }).catch(error => {
                messages.mensagemErro('Ocorreu um erro ao tentar deletar o Lançamento.')
            })
    }

    preparaFormularioCadastro = () => {
        this.props.history.push('/cadastro-lancamentos')
    }

    alterarStatus = (lancamento, status) => {
        this.service
            .alterarStatus(lancamento.id, status)
            .then(() => {
                const lancamentos = this.state.lancamentos

                const index = lancamentos.indexOf(lancamento)
                if (!index !== -1) {
                    lancamento['status'] = status
                    lancamentos[index] = lancamento
                    this.setState({ lancamentos })
                }
                messages.mensagemSucesso("Status atualizado com sucesso!")
            })
    }

    render() {

        const meses = this.service.obterListaMeses()

        const tipos = this.service.obterListaTipos()


        let categoriasLista = []
        categoriasLista.push({ value: null, label: "Selecione..." })
        this.state.categorias.map((categorias) => {
            categoriasLista.push({ value: categorias.descricao, label: categorias.descricao })

        })


        const footerDeletar = (
            <button className="btn btn-success" label="Confirmar" onClick={this.deletar} autoFocus >Deletar</button>
        );

        const footerSimOuNao = (
            <div className="modal-footer">
                <Button label="Sim" icon={xCancelar} onClick={this.cancelarDelecao} />
            </div>
        )


        return (
            <Card title='Gerenciar Lançamentos'>
                <div className="row mb-3">
                    <div className="col-md-6">
                        <div className="bs-component">
                            <FormGroup htmlFor="inputAno" label="Ano: *">
                                <input type="text"
                                    className="form-control"
                                    id="inputAno"
                                    value={this.state.ano}
                                    onChange={e => this.setState({ ano: e.target.value })}
                                    placeholder="Digite o Ano " />

                            </FormGroup>
                            <FormGroup htmlFor="inputMes" label="Mês: ">
                                <SelectMenu id="inputMes"
                                    value={this.state.mes}
                                    onChange={e => this.setState({ mes: e.target.value })}
                                    className="form-control"
                                    lista={meses} />
                            </FormGroup>
                            <FormGroup htmlFor="inputDesc" label="Descrição: *">
                                <input type="text"
                                    className="form-control"
                                    id="inputDesc"
                                    value={this.state.descricao}
                                    onChange={e => this.setState({ descricao: e.target.value })}
                                    placeholder="Digite a descrição " />

                            </FormGroup>
                            <FormGroup htmlFor="inputTipo" label="Tipo Lançamento: ">
                                <SelectMenu id="inputTipo"
                                    value={this.state.tipo}
                                    onChange={e => this.setState({ tipo: e.target.value })}
                                    className="form-control"
                                    lista={tipos} />
                            </FormGroup>
                            <FormGroup htmlFor="inputCategoria" label="Categoria: ">
                                <SelectMenu id="inputCategoria"
                                    value={this.state.categoria}
                                    onChange={e => this.setState({ categoria: e.target.value })}
                                    className="form-control"
                                    lista={categoriasLista} />
                            </FormGroup>


                            <button onClick={this.buscar} type="button" className="btn btn-success"> <i className="pi pi-search"></i> Buscar</button>
                            <button onClick={this.preparaFormularioCadastro} type="button" className="btn btn-danger"> <i className="pi pi-plus"></i> Cadastrar</button>
                            <button type="button" className="btn btn-info"> <i className="pi pi-plus"></i> Exportar Dados</button>

                        </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '50%', height: '100%', margin: '0px', gap: '18px' }}>

                        <h2 style={{ margin: '0px' }}>Outras opções</h2>
                        <hr style={{ width: '100%', margin: '0px' }} />

                        <button onClick={this.abrirCadastrarCategoria} style={{ margin: '0px' }} className="btn border border-secondary d-flex align-items-center justify-content-center mx-auto">
                            <img src={plusCircle} alt="Ícone Plus Circle" className="mr-2" />
                            <div>Cadastrar nova categoria</div>
                        </button>
                        <hr style={{ width: '100%', margin: '0px' }} />
                        <Dialog header="Cadastrar Categoria" visible={this.state.showCadastrarCategoriaDialog} style={{ width: '50vw' }} onHide={() => this.setState({ showCadastrarCategoriaDialog: false })} footer={footerSimOuNao}>
                            <p className="m-0">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                                consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                            </p>
                        </Dialog>


                        <button onClick={this.abrirUpload} style={{ margin: '0px' }} className="btn border border-secondary d-flex align-items-center justify-content-center mx-auto">
                            <img src={download} alt="Ícone Download" className="mr-2" />
                            <div>Realizar upload de arquivo</div>
                        </button>
                        <hr style={{ width: '100%', margin: '0' }} />
                        <Dialog
                            header="Upload - Arquivo CSV"
                            visible={this.state.showUploadDialog}
                            style={{ width: '50vw', backgroundColor: 'grey' }}
                            onHide={() => this.setState({ showUploadDialog: false })}>
                            <div className="card">
                                <div className="card-header">
                                    <button style={{ backgroundColor: '#007BFF' }} className="btn text-white d-inline-flex align-items-center">
                                        <img src={selectFile}></img>
                                        Selecione o arquivo
                                    </button>
                                    <button style={{ backgroundColor: '#17A2B8' }} className="btn text-white d-inline-flex align-items-center">
                                        <img src={upload}></img>
                                        Upload
                                    </button>
                                    <button style={{ backgroundColor: '#DC3545' }} className="btn text-white d-inline-flex align-items-center">
                                        <img src={xCancelar}></img>
                                        Cancelar
                                    </button>
                                </div>
                                <div className="card-body">
                                    <h5>Arraste e solte o arquivo aqui para fazer o upload!</h5>
                                </div>
                            </div>

                        </Dialog>


                    </div>

                </div>
                <div className="row">
                    <div className="col-md-12">
                        <div className="bs-component">
                            <LancamentosTable lancamentos={this.state.lancamentos}
                                deleteAction={this.abrirConfirmacao}
                                editAction={this.editar}
                                alterarStatus={this.alterarStatus} />

                        </div>
                    </div>
                    <Dialog
                        header="Confirmação"
                        visible={this.state.showConfirmDialog}
                        style={{ width: '50vw' }}
                        footer={footerDeletar}
                        onHide={() => this.setState({ showConfirmDialog: false })}>
                        <p className="m-0">
                            Deseja confirmar a exclusão deste lançamento?
                        </p>
                    </Dialog>
                </div>
            </Card>
        )
    }

}

export default withRouter(ConsultaLancamentos)
import React, { useState, useEffect } from "react"
import { withRouter } from "react-router-dom"
import Card from "../../components/card"
import FormGroup from "../../components/form-group"
import SelectMenu from "../../components/selectMenu"
import LancamentosTable from "./lancamentosTable"
import LocalStorageService from "../../app/services/localstorageService"
import * as messages from "../../components/toastr"
import { Dialog } from 'primereact/dialog'
import { mensagemErro, mensagemSucesso, mensagemAlert } from '../../components/toastr'
import UploadButtons from "../../components/uploadButtons"
import DownloadButtons from "../../components/downloadButtons"
import ArquivoSelecionado from "../../components/arquivoSelecionado"
import ArquivoNaoSelecionado from "../../components/arquivoNaoSelecionado"

import LancamentoService from "../../app/services/lancamentoService"
import CategoriaService from "../../app/services/categoriaService"
import CsvService from "../../app/services/csvService"
import MapaService from "../../app/services/mapaService"
import { obterListaMeses, obterListaTipos } from "../../app/services/obterListasDefault"

import Mapa from "../../arcGIS/Mapa"
import FeatureLayer from "@arcgis/core/layers/FeatureLayer.js"
import Graphic from "@arcgis/core/Graphic"
import Point from "@arcgis/core/geometry/Point"
import axios from "axios"

function ConsultaLancamentos(props) {
    const [ano, setAno] = useState('')
    const [mes, setMes] = useState('')
    const [tipo, setTipo] = useState('')
    const [descricao, setDescricao] = useState('')
    const [status, setStatus] = useState('')
    const [categoria, setCategoria] = useState(null)
    const [latitude, setLatitude] = useState('')
    const [longitude, setLongitude] = useState('')
    const [categoriaCadastroDescricao, setCategoriaCadastroDescricao] = useState('')
    const [showConfirmDeleteDialog, setShowConfirmDeleteDialog] = useState(false)
    const [showUploadDialog, setShowUploadDialog] = useState(false)
    const [showCadastrarCategoriaDialog, setShowCadastrarCategoriaDialog] = useState(false)
    const [lancamentoDeletar, setLancamentoDeletar] = useState({})
    const [lancamentos, setLancamentos] = useState([])
    const [categorias, setCategorias] = useState([])
    const [arquivoSelecionado, setArquivoSelecionado] = useState(null)
    const [nomeArquivo, setNomeArquivo] = useState('')
    const [tamanhoArquivo, setTamanhoArquivo] = useState(null)
    const [isLoadingDownload, setIsLoadingDownload] = useState(false)
    const [isLoadingUpload, setIsLoadingUpload] = useState(false)
    const [showSizeError, setShowSizeError] = useState(false)
    const [showMapDialog, setShowMapDialog] = useState(false)
    const urlServico = "https://services3.arcgis.com/cS4GcXNpyMgMVA4J/ArcGIS/rest/services/MapGuilhermeAriza/FeatureServer/0"
    const service = new LancamentoService()
    const serviceCategoria = new CategoriaService()
    const serviceCsv = new CsvService()
    const serviceMapa = new MapaService()

    useEffect(() => {
        serviceCategoria
            .obterTodasCategorias()
            .then(response => {
                setCategorias(response.data)
            }).catch(error => {
                messages.mensagemErro(error.response.data)
            })
    }, [])

    const buscar = () => {
        if (!ano) {
            messages.mensagemErro('O preenchimento do campo ano é obrigatório.')
            return false
        }
        const usuarioLogado = LocalStorageService.obterItem('_usuario_logado')
        const lancamentoFiltro = {
            ano,
            mes,
            tipo,
            descricao,
            status,
            categoria,
            latitude,
            longitude,
            usuario: usuarioLogado.id
        }
        service
            .consultar(lancamentoFiltro)
            .then(resposta => {
                const lista = resposta.data
                if (lista.length < 1) {
                    messages.mensagemAlert("Nenhum resultado encontrado")
                }
                setLancamentos(lista)
            }).catch(error => { })
    }

    const definitionExpressionFiltroMapa = () => {
        const usuarioLogado = LocalStorageService.obterItem('_usuario_logado')
        const lancamentoFiltro = {
            ano,
            mes,
            tipo,
            descricao,
            status,
            categoria,
            usuario: usuarioLogado.id
        }
        return serviceMapa.aplicarFiltroMapa(lancamentoFiltro)
    }

    const alterarStatusGdb = async (id, status) => {
        const usuarioLogado = LocalStorageService.obterItem('_usuario_logado')
        var objectId
        try {
            const consultaResponse = await axios.get(`${urlServico}/query`, {
                params: {
                    where: `id=${id}`,
                    returnIdsOnly: true,
                    f: 'json'
                },
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            })
            objectId = consultaResponse.data.objectIds ? consultaResponse.data.objectIds[0] : null
        } catch (error) {
            console.error('Erro ao fazer a solicitação:', error)
        }
        let featureLayer = new FeatureLayer({
            url: urlServico,
            objectIdField: "OBJECTID"
        })
        let attributes = {
            "objectid": objectId,
            "id": id,
            "status": status,
            "id_usuario": usuarioLogado.id,
            "latitude": latitude,
            "longitude": longitude,
        }
        var point = new Point({
            longitude: longitude,
            latitude: latitude,
        })
        const updateFeature = new Graphic({
            geometry: point,
            attributes: attributes,
        })
        featureLayer.applyEdits({
            updateFeatures: [updateFeature]
        }).then()
    }
    
    const deletarGdb = async () => {
        var objectId
        try {
            const consultaResponse = await axios.get(`${urlServico}/query`, {
                params: {
                    where: `id=${lancamentoDeletar.id}`,
                    returnIdsOnly: true,
                    f: 'json'
                },
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            })
            objectId = consultaResponse.data.objectIds ? consultaResponse.data.objectIds[0] : null
        } catch (error) {
            console.error('Erro ao fazer a solicitação:', error)
        }
        let featureLayer = new FeatureLayer({
            url: urlServico,
            objectIdField: "OBJECTID"
        })
        let deleteFeature = {
            objectId: objectId,
            attributes: {
                "objectid": objectId,
            }
        }
        featureLayer.applyEdits({
            deleteFeatures: [deleteFeature]
        }).then()
    }

    const editar = (id) => {
        props.history.push(`/cadastro-lancamentos/${id}`)
    }

    const abrirConfirmacao = (lancamento) => {
        setShowConfirmDeleteDialog(true)
        setLancamentoDeletar(lancamento)
    }

    const abrirUpload = () => {
        setShowUploadDialog(true)
    }

    const abrirCadastrarCategoria = () => {
        setShowCadastrarCategoriaDialog(true)
    }
    
    const resetStatesUpload = () => {
        setArquivoSelecionado(null)
        setShowUploadDialog(false)
        setShowSizeError(false)
    }

    const resetaArquivoSelecionado = () => {
        setArquivoSelecionado(null)
        setShowSizeError(false)
    }

    const deletar = () => {
        service
            .deletar(lancamentoDeletar.id)
            .then(response => {
                const updatedLancamentos = lancamentos.filter(l => l.id !== lancamentoDeletar.id)
                setLancamentos(updatedLancamentos)
                setShowConfirmDeleteDialog(false)
                mensagemSucesso('Lançamento deletado com sucesso!')
            }).catch(error => {
                messages.mensagemErro('Ocorreu um erro ao tentar deletar o Lançamento.')
            })
            deletarGdb()
    }

    const preparaFormularioCadastro = () => {
        props.history.push('/cadastro-lancamentos')
    }

    const alterarStatus = (lancamento, status) => {
        service
            .alterarStatus(lancamento.id, status)
            .then(() => {
                const updatedLancamentos = lancamentos.map(l => {
                    if (l.id === lancamento.id) {
                        l.status = status
                    }
                    return l
                })
                setLancamentos(updatedLancamentos)
                mensagemSucesso("Status atualizado com sucesso!")
            }).catch(error => { })
        alterarStatusGdb(lancamento.id, status)
    }

    const cadastraCategoria = () => {
        const categoriaCadastro = { descricao: categoriaCadastroDescricao }
        serviceCategoria
            .salvar(categoriaCadastro)
            .then(() => {
                mensagemSucesso('Categoria cadastrada com sucesso!')
                serviceCategoria
                    .obterTodasCategorias()
                    .then(response => {
                        setCategorias(response.data)
                    }).catch(error => {
                        messages.mensagemErro(error.response.data)
                    })
                setShowCadastrarCategoriaDialog(false)
                setCategoriaCadastroDescricao('')
            }).catch(error => {
                mensagemErro(error.response.data.message)
            })
    }

    const formatarFileSize = (size) => {
        if (size === 0) return '0 Bytes'
        if (size >= 15000000) return setShowSizeError(true)
        const constanteConversao = 1024
        const tamanhos = ['Bytes', 'KB', 'MB', 'GB', 'TB']
        const medida = Math.floor(Math.log(size) / Math.log(constanteConversao))
        return parseFloat((size / Math.pow(constanteConversao, medida)).toFixed(2)) + ' ' + tamanhos[medida]
    }

    const downloadArquivo = (content, fileName, contentType) => {
        const a = document.createElement("a")
        const file = new Blob([content], { type: contentType })
        a.href = URL.createObjectURL(file)
        a.download = fileName
        a.click()
    }

    const carimboArquivo = () => {
        const currentDate = new Date()
        const year = currentDate.getFullYear()
        const month = String(currentDate.getMonth() + 1).padStart(2, '0')
        const day = String(currentDate.getDate()).padStart(2, '0')
        const hour = String(currentDate.getHours()).padStart(2, '0')
        const minute = String(currentDate.getMinutes()).padStart(2, '0')
        const second = String(currentDate.getSeconds()).padStart(2, '0')
        const dataFormatada = `${year}-${month}-${day}_${hour}-${minute}-${second}`
        return dataFormatada
    }

    const handleArquivoSelecionado = (e) => {
        setArquivoSelecionado(e.target.files[0])
        setNomeArquivo(e.target.files[0].name)
        setTamanhoArquivo(formatarFileSize(e.target.files[0].size))
    }

    const submitGdbEmMassa = (lancamentosValidados) => {
        const layer = new FeatureLayer({
            url: urlServico,
        })
        const listaDeFeatures = lancamentosValidados.map((lancamento) => {
            const attributes = {
                "valor": lancamento.valor,
                "id_usuario": lancamento.usuario,
                "mes": lancamento.mes,
                "ano": lancamento.ano,
                "descricao": lancamento.descricao,
                "tipo": lancamento.tipo,
                "status": lancamento.status,
                "data_cadastro": new Date(),
                "id": lancamento.id,
                "latitude": lancamento.latitude,
                "longitude": lancamento.longitude,
                "descricao_categoria": lancamento.categoriaDescricao
            }
            const point = new Point({
                longitude: lancamento.longitude,
                latitude: lancamento.latitude
            })
            const addFeature = new Graphic({
                geometry: point,
                attributes: attributes
            })
            return addFeature
        })
        layer.applyEdits({
            addFeatures: listaDeFeatures
        })
    }

    const handleUploadArquivo = () => {
        if (showSizeError) return
        if (!arquivoSelecionado) {
            mensagemErro('Nenhum arquivo selecionado')
            return
        }

        setIsLoadingUpload(true)
        const formData = new FormData()
        formData.append('file', arquivoSelecionado)
        serviceCsv
            .upload(formData)
            .then(response => {
                submitGdbEmMassa(response.data.lancamentosValidados)
                mensagemAlert('Total de linhas processadas: ' + response.data.lancamentosTotais + "\nLinhas processadas com sucesso: " + response.data.lancamentosComSucesso)
                serviceCategoria
                    .obterTodasCategorias()
                    .then(response => {
                        setCategorias(response.data)
                    }).catch(error => {
                        messages.mensagemErro(error.response.data)
                    })
            })
            .catch(error => {
                console.error('Erro no upload do arquivo:', error)
                mensagemErro('Erro ao enviar arquivo. Por favor, tente novamente.')
            }).finally(() => {
                setIsLoadingUpload(false)
                resetStatesUpload()
            })
    }


    const download = () => {
        setIsLoadingDownload(true)
        const lancamentoFiltro = {
            ano,
            mes,
            descricao,
            tipo,
            categoria,
        }
        serviceCsv
            .download(lancamentoFiltro)
            .then(resposta => {
                const dados = JSON.stringify(resposta.data)
                downloadArquivo(dados, "LançamentoDownloadData-" + carimboArquivo(), "application/json")
                setIsLoadingDownload(false)
            }).catch(error => { })
    }

    const meses = obterListaMeses()
    const tipos = obterListaTipos()
    let categoriasLista = []
    categoriasLista.push({ value: null, label: "Selecione..." })
    categorias.forEach(categoriaIteracao => {
        categoriasLista.push({ value: categoriaIteracao.id, label: categoriaIteracao.descricao })
    })

    return (
        <Card title='Gerenciar Lançamentos'>
            <div className="row mb-3">
                <div className="col-md-6">
                    <div className="bs-component">
                        <FormGroup htmlFor="inputAno" label="Ano: *">
                            <input type="text"
                                className="form-control"
                                id="inputAno"
                                value={ano}
                                onChange={e => setAno(e.target.value)}
                                placeholder="Digite o Ano " />
                        </FormGroup>
                        <FormGroup htmlFor="inputMes" label="Mês: ">
                            <SelectMenu id="inputMes"
                                value={mes}
                                onChange={e => setMes(e.target.value)}
                                className="form-control"
                                lista={meses} />
                        </FormGroup>
                        <FormGroup htmlFor="inputDesc" label="Descrição: ">
                            <input type="text"
                                className="form-control"
                                id="inputDesc"
                                value={descricao}
                                onChange={e => setDescricao(e.target.value)}
                                placeholder="Digite a descrição " />
                        </FormGroup>
                        <FormGroup htmlFor="inputTipo" label="Tipo Lançamento: ">
                            <SelectMenu id="inputTipo"
                                value={tipo}
                                onChange={e => setTipo(e.target.value)}
                                className="form-control"
                                lista={tipos} />
                        </FormGroup>
                        <FormGroup htmlFor="inputCategoria" label="Categoria: ">
                            <SelectMenu id="inputCategoria"
                                value={categoria}
                                onChange={e => setCategoria(e.target.value)}
                                className="form-control"
                                lista={categoriasLista} />
                        </FormGroup>
                        {isLoadingDownload ?
                            <DownloadButtons isDisabled={true} />
                            :
                            <DownloadButtons isDisabled={false} buscar={buscar} preparaFormularioCadastro={preparaFormularioCadastro} download={download} />
                        }
                    </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '50%', height: '100%', margin: '0px', gap: '18px' }}>
                    <h2 className="m-0">Outras opções</h2>
                    <hr className="w-100 m-0" />
                    <button onClick={abrirCadastrarCategoria} className="btn border border-secondary d-flex align-items-center justify-content-center mx-auto">
                        <img src='/icons/Plus circle.svg' alt="Ícone Plus Circle" className="mr-2" />
                        <div>Cadastrar nova categoria</div>
                    </button>
                    <hr className="w-100 m-0" />
                    <Dialog header="Cadastrar Categoria" visible={showCadastrarCategoriaDialog} style={{ width: '50vw' }} onHide={() => setShowCadastrarCategoriaDialog(false)}>
                        <p>Descrição:</p>
                        <input type="text"
                            className="form-control"
                            id="inputDescricao"
                            value={categoriaCadastroDescricao}
                            onChange={e => setCategoriaCadastroDescricao(e.target.value)}
                            placeholder="Digite a descrição" />
                        <div className="mt-4 d-flex flex-row-reverse">
                            <button className="btn btn-info d-inline-flex align-items-center">
                                <img className="mx-1" src='/icons/tickOk.svg' alt="Ok"></img>
                                <div onClick={cadastraCategoria} className="mx-1 text-light">Confirmar</div>
                            </button>
                            <button onClick={() => (setShowCadastrarCategoriaDialog(false), setCategoriaCadastroDescricao(''))} className="btn d-inline-flex align-items-center">
                                <img className="mr-1" src='/icons/XAzul.svg' alt="Ícone fechar"></img>
                                <div className="text-info">Cancelar</div>
                            </button>
                        </div>
                    </Dialog>
                    <button onClick={abrirUpload} className="btn border border-secondary d-flex align-items-center justify-content-center mx-auto m-0">
                        <img src="/icons/Download.svg" alt="Ícone Download" className="mr-2" />
                        <div>Realizar upload de arquivo</div>
                    </button>
                    <hr style={{ width: '100%', margin: '0' }} />
                    <Dialog
                        header="Upload - Arquivo CSV"
                        visible={showUploadDialog}
                        style={{ width: '50vw', backgroundColor: 'grey' }}
                        onHide={() => (setShowUploadDialog(false), setArquivoSelecionado(null))}>
                        <div className="card">
                            <div className="card-header">
                                {isLoadingUpload ?
                                    <UploadButtons isDisabled={true} />
                                    :
                                    <UploadButtons isDisabled={false}
                                        handleArquivoSelecionado={handleArquivoSelecionado}
                                        handleUploadArquivo={handleUploadArquivo}
                                        resetArquivoSelecionadoUpload={resetaArquivoSelecionado}
                                    />
                                }
                            </div>
                            {!arquivoSelecionado ?
                                <ArquivoNaoSelecionado
                                    handleArquivoSelecionado={handleArquivoSelecionado}
                                />
                                :
                                <ArquivoSelecionado
                                    showSizeError={showSizeError}
                                    nomeArquivo={nomeArquivo}
                                    tamanhoArquivo={tamanhoArquivo}
                                    resetArquivoSelecionadoUpload={resetaArquivoSelecionado}
                                />
                            }
                        </div>
                    </Dialog>
                    
                    <button onClick={() => setShowMapDialog(true) } className="btn border border-secondary d-flex align-items-center justify-content-center mx-auto m-0">
                        <img src="/icons/Map.svg" alt="Mapa" className="mr-2"/>
                        Visualizar lançamentos no mapa
                    </button>
                    <Dialog
                        header="Lançamentos realizados"
                        visible={showMapDialog}
                        style={{ width: '50vw', height: '50vh' }}
                        onHide={() => setShowMapDialog(false)}
                        >
                        <Mapa cadastrando={false} defExpressionMapaFiltro={definitionExpressionFiltroMapa()}/>
                    </Dialog>

                    <hr style={{ width: '100%', margin: '0' }} />
                </div>
            </div>
            <div className="row">
                <div className="col-md-12">
                    <div className="bs-component">
                        <LancamentosTable lancamentos={lancamentos}
                            deleteAction={abrirConfirmacao}
                            editAction={editar}
                            alterarStatus={alterarStatus} />
                    </div>
                </div>
                <Dialog
                    header="Confirmação"
                    visible={showConfirmDeleteDialog}
                    style={{ width: '50vw' }}
                    onHide={() => setShowConfirmDeleteDialog(false)}>
                    <p className="m-0">
                        Deseja confirmar a exclusão deste lançamento?
                    </p>
                    <div className="d-flex flex-row-reverse">
                        <button className="btn btn-danger" label="Confirmar" onClick={deletar} autoFocus >Deletar</button>
                        <button className="btn btn-info" label="Confirmar" onClick={() => setShowConfirmDeleteDialog(false)} autoFocus >Cancelar</button>
                    </div>
                </Dialog>
            </div>
        </Card>
    )
}
export default withRouter(ConsultaLancamentos)
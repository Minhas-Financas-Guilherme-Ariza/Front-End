import React, { useState, useEffect } from "react"
import { withRouter } from "react-router-dom"
import Card from "../../components/card"
import FormGroup from "../../components/form-group"
import SelectMenu from "../../components/selectMenu"
import * as messages from '../../components/toastr'
import { Dialog } from 'primereact/dialog'

import LocalStorageService from "../../app/services/localstorageService"
import LancamentoService from "../../app/services/lancamentoService"
import CategoriaService from "../../app/services/categoriaService"
import { obterListaMeses, obterListaTipos } from "../../app/services/obterListasDefault"
import Mapa from "../../arcGIS/Mapa"

import FeatureLayer from "@arcgis/core/layers/FeatureLayer.js"
import Graphic from "@arcgis/core/Graphic"
import Point from "@arcgis/core/geometry/Point"
import axios from "axios"
function CadastroLancamentos(props) {
    const [id, setId] = useState(null)
    const [descricao, setDescricao] = useState('')
    const [valor, setValor] = useState('')
    const [mes, setMes] = useState('')
    const [ano, setAno] = useState('')
    const [tipo, setTipo] = useState('')
    const [status, setStatus] = useState('')
    const [categoria, setCategoria] = useState({})
    const [usuario, setUsuario] = useState(null)
    const [atualizando, setAtualizando] = useState(false)
    const [categorias, setCategorias] = useState([])
    const [latitude, setLatitude] = useState('')
    const [longitude, setLongitude] = useState('')
    const [showMapDialog, setShowMapDialog] = useState(false)
    const service = new LancamentoService()
    const serviceCategoria = new CategoriaService()
    const urlServico = "https://services3.arcgis.com/cS4GcXNpyMgMVA4J/ArcGIS/rest/services/MapGuilhermeAriza/FeatureServer/0"

    useEffect(() => {
        const params = props.match.params
        if (params.id) {
            service.obterPorId(params.id)
                .then(response => {
                    setId(response.data.id)
                    setDescricao(response.data.descricao)
                    setValor(response.data.valor)
                    setMes(response.data.mes)
                    setAno(response.data.ano)
                    setTipo(response.data.tipo)
                    setUsuario(response.data.usuario)
                    setStatus(response.data.status)
                    setCategoria(response.data.categoria)
                    setLatitude(response.data.latitude)
                    setLongitude(response.data.longitude)
                    setAtualizando(true)
                }).catch(error => {
                    messages.mensagemErro(error.response.data)
                })
        }
        serviceCategoria.obterTodasCategorias()
            .then(response => {
                setCategorias(response.data)
            }).catch(error => {
                messages.mensagemErro(error.response.data)
            })
    }, [])

    const atualizarGdb = async () => {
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
            "descricao": descricao,
            "valor": valor,
            "mes": mes,
            "ano": ano,
            "tipo": tipo,
            "status": status,
            "id_usuario": usuarioLogado.id,
            "latitude": latitude,
            "longitude": longitude,
            "descricao_categoria": categorias[categoria].descricao,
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

    const submitGdb = (idGerado) => {
        const layer = new FeatureLayer({
            url: urlServico,
        })
        const usuarioLogado = LocalStorageService.obterItem('_usuario_logado')
        const attributes = {
            "SHAPE@XY": (parseFloat(longitude), parseFloat(latitude)),
            "valor": valor,
            "id_usuario": usuarioLogado.id,
            "mes": mes,
            "ano": ano,
            "descricao": descricao,
            "tipo": tipo,
            "status": "PENDENTE",
            "data_cadastro": new Date(),
            "id": idGerado,
            "latitude": latitude,
            "longitude": longitude,
            "descricao_categoria": categorias[categoria].descricao
        }
        var point = new Point({
            longitude: longitude,
            latitude: latitude
        })
        const addFeature = new Graphic({
            geometry: point,
            attributes: attributes
        })
        layer.applyEdits({
            addFeatures: [addFeature]
        })
    }

    const submit = () => {
        const usuarioLogado = LocalStorageService.obterItem('_usuario_logado')
        const lancamento = {
            descricao,
            valor,
            mes,
            ano,
            tipo,
            usuario: usuarioLogado.id,
            categoria,
            longitude,
            latitude
        }
        try {
            service.validar(lancamento)
        }
        catch (erro) {
            const mensagens = erro.mensagens
            mensagens.forEach(msg => messages.mensagemErro(msg))
            return false
        }
        service.salvar(lancamento)
            .then(response => {
                submitGdb(response.data.id)
                props.history.push('/consulta-lancamentos')
                messages.mensagemSucesso('Lançamento cadastrado com sucesso!')
            }).catch(error => {
                messages.mensagemErro(error.response.data)
            })
    }

    const atualizar = () => {
        const lancamento = {
            descricao,
            valor,
            mes,
            ano,
            tipo,
            id,
            usuario,
            status,
            categoria,
            latitude,
            longitude
        }
        atualizarGdb(lancamento)
        service.atualizar(lancamento)
            .then(() => {
                props.history.push('/consulta-lancamentos')
                messages.mensagemSucesso('Lançamento atualizado com sucesso!')
            }).catch(error => {
                messages.mensagemErro(error.response.data)
            })
    }

    const handleChange = (event) => {
        const { name, value } = event.target
        switch (name) {
            case "descricao":
                setDescricao(value)
                break
            case "valor":
                setValor(value)
                break
            case "mes":
                setMes(value)
                break
            case "ano":
                setAno(value)
                break
            case "tipo":
                setTipo(value)
                break
            case "categoria":
                setCategoria(value)
                break
            case "latitude":
                setLatitude(value)
                break
            case "longitude":
                setLongitude(value)
                break
            default:
                break
        }
    }
    const tipos = obterListaTipos()
    const meses = obterListaMeses()
    let categoriasLista = []
    categoriasLista.push({ value: null, label: "Selecione..." })
    categorias.map((categoria) => {
        categoriasLista.push({ value: categoria.id, label: categoria.descricao })
    })

    const receberLatitudeLongitude = (latitudeRecebida, longitudeRecebida) => {
        setLatitude(latitudeRecebida.toString())
        setLongitude(longitudeRecebida.toString())
    }

    return (
        <Card title={atualizando ? 'Atualização de Lançamento' : 'Cadastro de Lançamento'}>
            <div className="row">
                <div className="col-md-12">
                    <FormGroup id="inputDescricao" label="Descrição: *">
                        <input id="inputDescricao"
                            type="text"
                            name="descricao"
                            className="form-control"
                            value={descricao}
                            onChange={handleChange} />
                    </FormGroup>
                </div>
                <div className="col-md-4">
                    <FormGroup id="inputAno" label="Ano: *">
                        <input id="inputAno"
                            type="text"
                            name="ano"
                            className="form-control"
                            value={ano}
                            onChange={handleChange} />
                    </FormGroup>
                </div>
                <div className="col-md-4">
                    <FormGroup id="inputMes" label="Mes: *">
                        <SelectMenu id="inputMes"
                            lista={meses}
                            name="mes"
                            value={mes}
                            onChange={handleChange}
                            className="form-control" />
                    </FormGroup>
                </div>
                <div className="col-md-4">
                    <FormGroup id="inputValor" label="Valor: *">
                        <input
                            id="inputValor"
                            type="text"
                            className="form-control"
                            name="valor"
                            value={valor}
                            onChange={handleChange} />
                    </FormGroup>
                </div>
                <div className="col-md-4">
                    <FormGroup id="inputTipo" label="Tipo: *">
                        <SelectMenu
                            id="inputTipo"
                            lista={tipos}
                            className="form-control"
                            name="tipo"
                            value={tipo}
                            onChange={handleChange} />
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
                            value={status}
                            onChange={handleChange} />
                    </FormGroup>
                </div>
                <div className="col-md-4">
                    <FormGroup id="inputCategoria" label="Categoria: *">
                        <SelectMenu
                            id="inputCategoria"
                            lista={categoriasLista}
                            className="form-control"
                            name="categoria"
                            value={categoria}
                            onChange={handleChange} />
                    </FormGroup>
                </div>
                <div className="col-md-4">
                    <FormGroup id="inputLatitude" label="Latitude: ">
                        <input
                            id="inputLatitude"
                            type="text"
                            className="form-control"
                            disabled
                            name="latitude"
                            value={longitude || ''}
                            onChange={handleChange}
                        />
                    </FormGroup>
                </div>
                <div className="col-md-4">
                    <FormGroup id="inputLongitude" label="Longitude: ">
                        <input
                            id="inputLongitude"
                            type="text"
                            className="form-control"
                            disabled
                            name="longitude"
                            value={longitude || ''}
                            onChange={handleChange}
                            readOnly />
                    </FormGroup>
                </div>
                <div className="col-md-4">
                    <FormGroup >
                        <button onClick={() => setShowMapDialog(true)} className="form-control btn btn-outline-secondary">
                            <img src="/icons/Map.svg" alt="Mapa" className="mr-2" />
                            Abrir o mapa
                        </button>
                    </FormGroup>
                    <Dialog
                        header="Clique em algum lugar no mapa"
                        visible={showMapDialog}
                        style={{ width: '50vw', height: '50vh' }}
                        onHide={() => setShowMapDialog(false)}>
                        <Mapa enviarValor={receberLatitudeLongitude} cadastrando={true} />
                    </Dialog>
                </div>
                <hr />
                <div className="container-fluid">
                    <button onClick={e => props.history.push('/consulta-lancamentos')} className="btn btn-secondary"> <i className="pi pi-trash"></i> Cancelar</button>
                    {atualizando ? (
                        <button onClick={atualizar} className="btn btn-info "> <img src="/icons/Update.svg" alt="Atualizar" /> Atualizar</button>
                    ) : (
                        <button onClick={submit} className="btn btn-info"> <img src="/icons/XBranco.svg" alt="X branco" />  Salvar</button>
                    )}
                </div>
            </div>
        </Card>
    )
}
export default withRouter(CadastroLancamentos)
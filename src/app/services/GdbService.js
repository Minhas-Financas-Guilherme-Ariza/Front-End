import LocalStorageService from "../../app/services/localstorageService"

import FeatureLayer from "@arcgis/core/layers/FeatureLayer.js"
import Graphic from "@arcgis/core/Graphic"
import Point from "@arcgis/core/geometry/Point"
import axios from "axios"

const urlServiceLancamento = 'https://services3.arcgis.com/cS4GcXNpyMgMVA4J/ArcGIS/rest/services/MapGuilhermeAriza/FeatureServer/0'
export default class GdbService {
    atualizarGdb = async (lancamento, categorias) => {

        const usuarioLogado = LocalStorageService.obterItem('_usuario_logado')
        var objectId
        try {
            const consultaResponse = await axios.get(`${urlServiceLancamento}/query`, {
                params: {
                    where: `id=${lancamento.id}`,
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
            url: urlServiceLancamento,
            objectIdField: "OBJECTID"
        })
        let attributes = {
            "objectid": objectId,
            "id": lancamento.id,
            "descricao": lancamento.descricao,
            "valor": lancamento.valor,
            "mes": lancamento.mes,
            "ano": lancamento.ano,
            "tipo": lancamento.tipo,
            "status": lancamento.status,
            "id_usuario": usuarioLogado.id,
            "latitude": lancamento.latitude,
            "longitude": lancamento.longitude,
            "descricao_categoria": categorias[lancamento.categoria-1] ? categorias[lancamento.categoria-1].descricao :'', //Id do banco começa em 1 e da lista começa em 0
        }
        var point = new Point({
            longitude: lancamento.longitude,
            latitude: lancamento.latitude,
        })
        const updateFeature = new Graphic({
            geometry: point,
            attributes: attributes,
        })
        featureLayer.applyEdits({
            updateFeatures: [updateFeature]
        }).then()
    }

    submitGdb = (lancamento, idGerado, categorias) => {
        const layer = new FeatureLayer({
            url: urlServiceLancamento,
        })
        const usuarioLogado = LocalStorageService.obterItem('_usuario_logado')
        const attributes = {
            "valor": lancamento.valor,
            "id_usuario": usuarioLogado.id,
            "mes": lancamento.mes,
            "ano": lancamento.ano,
            "descricao": lancamento.descricao,
            "tipo": lancamento.tipo,
            "status": "PENDENTE",
            "data_cadastro": new Date(),
            "id": idGerado,
            "latitude": lancamento.latitude,
            "longitude": lancamento.longitude,
        }
        if (lancamento.categoria) {
            attributes.descricao_categoria = categorias[lancamento.categoria - 1].descricao //Id do banco começa em 1 e da lista começa em 0
        }
        var point = new Point({
            longitude: lancamento.longitude,
            latitude: lancamento.latitude
        })
        const addFeature = new Graphic({
            geometry: point,
            attributes: attributes
        })
        layer.applyEdits({
            addFeatures: [addFeature]
        })
    }
    alterarStatusGdb = async (id, status, latitude, longitude) => {
        const usuarioLogado = LocalStorageService.obterItem('_usuario_logado')
        var objectId
        try {
            const consultaResponse = await axios.get(`${urlServiceLancamento}/query`, {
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
            url: urlServiceLancamento,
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

    deletarGdb = async (lancamentoDeletar) => {
        var objectId
        try {
            const consultaResponse = await axios.get(`${urlServiceLancamento}/query`, {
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
            url: urlServiceLancamento,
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

    submitGdbEmMassa = (lancamentosValidados) => {
        const layer = new FeatureLayer({
            url: urlServiceLancamento,
        })
        console.log(lancamentosValidados)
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

}
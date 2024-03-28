import React, { useEffect } from "react"
import "@arcgis/core/assets/esri/themes/light/main.css"
import ScaleBar from "@arcgis/core/widgets/ScaleBar"
import Search from "@arcgis/core/widgets/Search"
import WebMap from "@arcgis/core/WebMap"
import esriConfig from "@arcgis/core/config"
import MapView from "@arcgis/core/views/MapView"
import Graphic from "@arcgis/core/Graphic"
import * as messages from '../components/toastr'

export default function Mapa({ cadastrando, enviarValor, defExpressionMapaFiltro }) {

    useEffect(
        () => {
            esriConfig.portalUrl = "https://muralis.maps.arcgis.com/"
            const webmap = new WebMap({
                portalItem: {
                    id: "199b327fd4cf4e49b50ff27dc856f521"
                }
            })
            const view = new MapView({
                container: "viewDiv",
                map: webmap

            })
            const scalebar = new ScaleBar({
                view: view
            })
            view.ui.add(scalebar, "bottom-left")
            const search = new Search({
                view: view
            })
            view.ui.add(search, "top-right")
            if (cadastrando == true) {
                view.on("click", (e) => {
                    view.graphics.removeAll()
                    const point = {
                        type: "point",
                        longitude: e.mapPoint.longitude,
                        latitude: e.mapPoint.latitude,
                    }

                    const pointGraphic = new Graphic({
                        geometry: point,
                        symbol: {
                            type: "simple-marker",
                            path: "M16,3.5c-4.142,0-7.5,3.358-7.5,7.5c0,4.143,7.5,18.121,7.5,18.121S23.5,15.143,23.5,11C23.5,6.858,20.143,3.5,16,3.5z M16,14.584c-1.979,0-3.584-1.604-3.584-3.584S14.021,7.416,16,7.416S19.584,9.021,19.584,11S17.979,14.584,16,14.584z",
                            size: "30px",
                            color: "#FFD700",
                            outline: {
                                color: "white"
                            }

                        }
                    })
                    view.graphics.add(pointGraphic)
                    enviarLatitudeLongitude(e.mapPoint.latitude, e.mapPoint.longitude)
                })
            }
            const enviarLatitudeLongitude = (latitude, longitude) => {
                enviarValor(latitude, longitude)
            }
            // Atribui a expressão de definição à primeira camada do webmap
            view.when(() => {
                if (defExpressionMapaFiltro) {
                    const layerLancamentosFiltrados  = webmap.layers.items[0] // Atribui à primeira camada
                    layerLancamentosFiltrados.definitionExpression = defExpressionMapaFiltro
                }
            }).then(() => { })
            messages.mensagemSucesso('Mapa carregado com sucesso!')
        },
        []
    )

    return (

        <div id="viewDiv" style={{
            padding: '0',
            margin: '0',
            height: '100%',
            width: '100%'
        }}></div>
    )
}
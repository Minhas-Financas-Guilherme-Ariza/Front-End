import React, {useEffect} from "react";
import "@arcgis/core/assets/esri/themes/light/main.css";
import ScaleBar from "@arcgis/core/widgets/ScaleBar";
import Legend from "@arcgis/core/widgets/Legend";
import WebMap from "@arcgis/core/WebMap";
import esriConfig from "@arcgis/core/config";
import MapView from "@arcgis/core/views/MapView"
import Graphic from "@arcgis/core/Graphic"
import * as messages from '../components/toastr'
import FeatureLayer from "@arcgis/core/layers/FeatureLayer.js";

export default function Mapa({cadastrando, enviarValor, defExpressionMapaFiltro}) {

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
        
            });
        
            const scalebar = new ScaleBar({
                view: view
            });
        
            view.ui.add(scalebar, "bottom-left");
        
            const legend = new Legend({
                view: view
            });
        
            view.ui.add(legend, "top-right");

            if(cadastrando == true){
                view.on("click",  (e) => {
                    view.graphics.removeAll()
                    const point = { 
                        type: "point",
                        longitude: e.mapPoint.longitude,
                        latitude: e.mapPoint.latitude,
                        
                    }

                    const pointGraphic = new Graphic({
                        geometry: point,
                        type: "simple",
                        
                     })
                     view.graphics.add(pointGraphic)
                
                     enviarLatitudeLongitude(e.mapPoint.latitude, e.mapPoint.longitude);

                })
            } 

            const enviarLatitudeLongitude = (latitude, longitude) => {
                enviarValor(latitude, longitude);
            }

            view.when(() => {
                if (defExpressionMapaFiltro) {
                    const layer = webmap.layers.items[0]
                    layer.definitionExpression = defExpressionMapaFiltro;
                    console.log(webmap.layers.items)
                    console.log("Filtro aplicado com sucesso!");
                }
            }).then(() => {})

            messages.mensagemSucesso('Mapa carregado com sucesso!');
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
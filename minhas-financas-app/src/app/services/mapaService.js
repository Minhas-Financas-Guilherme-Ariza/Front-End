import { addFeatures } from "@esri/arcgis-rest-request"
import SpatialReference from "@arcgis/core/geometry/SpatialReference.js";
import FeatureLayer from "@arcgis/core/layers/FeatureLayer.js";

export default function MapaService (props, longitude, latitude) {

    const featureFilter = new FeatureFilter({
        where: "BoroughEdge='true'"
      })
      layer.featureEffect = new FeatureEffect({
        filter: featureFilter,
        includedEffect: "drop-shadow(3px, 3px, 3px, black)",
        excludedEffect: "blur(1px) brightness(65%)"
      })

    const layer = new FeatureLayer({
        url: "https://services3.arcgis.com/cS4GcXNpyMgMVA4J/ArcGIS/rest/services/MapGuilhermeAriza/FeatureServer/0"
      })

      const layer1 = new FeatureLayer({
        portalItem: {
          id: "8d26f04f31f642b6828b7023b84c2188"
        }
      });


        // const attributes = {};
        // attributes["Description"] = "This is the description";
        // attributes["Address"] = "380 New York St";
        
        const attributes = {
            "SHAPE@XY": (longitude,latitude),
            "valor": valor,
            "id_usuario": status,
            "mes": mes,
            "ano": ano,
            "descricao": descricao,
            "tipo": tipo,
            "status": status,
            "data_cadastro": "2024-03-21",
            "id": id,
            "latitude": latitude,
            "longitude": longitude,
            "descricao_categoria": categoria.descricao

        }
    
      
        const addFeature =  new Graphic({
          geometry: (longitude, latitude),
          attributes: attributes
        })
      
      
        const promise = featureLayer.applyEdits({
          addFeatures: [addFeature],
        })


        // const deleteFeatures = [
        //   { objectId: 467 },
        //   { objectId: 500 }
        // ];
      
        // or specify globalIds of features to be deleted
        // const deleteFeature = [
        //  { globalId: "18633204-1801-4d35-a73a-174563608ad9" }
        // ];





    addFeatures({
        url: "https://services3.arcgis.com/cS4GcXNpyMgMVA4J/ArcGIS/rest/services/MapGuilhermeAriza/FeatureServer/0",
        features:[{
            geometry:{
                x: props.longitude,
                y: props.latitude,  
                spatialReference : SpatialReference.WGS84(),

                attributes: {
                    "SHAPE@XY": (props.longitude,props.latitude),
                    "valor": props.valor,
                    "id_usuario": props.status,
                    "mes": props.mes,
                    "ano": props.ano,
                    "descricao": props.descricao,
                    "tipo": props.tipo,
                    "status": props.status,
                    "data_cadastro": "2024-03-21",
                    "id": props.id,
                    "latitude": props.latitude,
                    "longitude": props.longitude,
                    "descricao_categoria": props.categoria.descricao

                }
            }
        }]
    })
}
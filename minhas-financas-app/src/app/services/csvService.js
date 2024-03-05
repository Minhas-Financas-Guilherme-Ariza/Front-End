import ApiService from "../apiservice"
import ErroValidacao from "../exception/ErroValidacao";

export default class CsvService extends ApiService{

    constructor(){
        super('/api/arquivo')
    }

  

    upload(file){
        return this.post("/upload", file)
    }

    
    download(lancamentoFiltro){
        let params = "";
        if(lancamentoFiltro.ano){
            params = `${params}ano=${lancamentoFiltro.ano}`
        }
        if(lancamentoFiltro.mes){
            params = `${params}&mes=${lancamentoFiltro.mes}`
        }
        if(lancamentoFiltro.tipo){
            params = `${params}&tipo=${lancamentoFiltro.tipo}`
        }
        if(lancamentoFiltro.status){
            params = `${params}&status=${lancamentoFiltro.status}`
        }
        if(lancamentoFiltro.usuario){
            params = `${params}&usuario=${lancamentoFiltro.usuario}`
        }
        if(lancamentoFiltro.descricao){
            params = `${params}&descricao=${lancamentoFiltro.descricao}`
        }
        if(lancamentoFiltro.categoria){
            params = `${params}&id_categoria=${lancamentoFiltro.categoria}`
        }
        console.log(`localhost:8080/api/arquivo/download?${params}`)
        return this.get(`/download?${params}`)
    }

}
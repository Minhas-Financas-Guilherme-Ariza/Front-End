import ApiService from "../apiservice"

export default class CsvService extends ApiService{

    constructor(){
        super('/api/arquivo')
    }

    download(lancamentoFiltro) {
        return this.get("/download", lancamentoFiltro)
    }

    upload(file){
        return this.post("/upload", file)
    }

}
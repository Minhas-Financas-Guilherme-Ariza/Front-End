import ApiService from "../apiservice"

export default class CategoriaService extends ApiService{

    constructor(){
        super('/api/categorias')
    }

    obterTodasCategorias() {
        return this.get("")
    }

    salvar(categoria){
        return this.post("", categoria)
    }

}
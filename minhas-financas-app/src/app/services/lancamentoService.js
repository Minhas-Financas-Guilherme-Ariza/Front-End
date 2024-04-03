import ApiService from "../apiservice"
import ErroValidacao from "../exception/ErroValidacao"

export default class LancamentoService extends ApiService{

    constructor(){
        super('/api/lancamentos')
    }

    obterPorId(id){
        return this.get(`/${id}`)
    }

    alterarStatus(id, status){
        return this.put(`/${id}/atualiza-status`, { status })
    }

    validar(lancamento){
        const erros = []
        if(!lancamento.ano ){
            erros.push('Informe o Ano.')
        }
        if(lancamento.ano.length > 4){
            erros.push('Informe um Ano com no máximo 4 dígitos.')
        }
        if(lancamento.ano.length < 4){
            erros.push('Informe um Ano com no mínimo 4 dígitos.')
        }
        if(!lancamento.mes){
            erros.push('Informe o Mês.')
        }
        if(!lancamento.descricao){
            erros.push('Informe a Descrição.')
        }
        if(!lancamento.valor){
            erros.push('Informe o Valor.')
        }
        if(!lancamento.tipo){
            erros.push('Informe o Tipo.')
        }

        if(erros && erros.length > 0){
            throw new ErroValidacao(erros)
        }

    }

    salvar(lancamento){
        return this.post('/', lancamento)
    }

    atualizar(lancamento){
        return this.put(`/${lancamento.id}`, lancamento)
    }

    consultar(lancamentoFiltro){
        let params = `?ano=${lancamentoFiltro.ano}`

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
        if(lancamentoFiltro.categoria && lancamentoFiltro.categoria != "Selecione..."){
            params = `${params}&id_categoria=${lancamentoFiltro.categoria}`
        }

        return this.get(params)
    }

    deletar(id){
        return this.delete(`/${id}`)
    }
}
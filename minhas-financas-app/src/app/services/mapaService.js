export default class MapaService{
    aplicarFiltroMapa(lancamentoFiltro, categorias){
        const ano = new Date().getFullYear() 

        let query = `ano=${lancamentoFiltro.ano || ano}`
        query = `${query} AND id_usuario='${lancamentoFiltro.usuario}'`
        if(lancamentoFiltro.mes){
            query = `${query} AND mes='${lancamentoFiltro.mes}'`
        }
        if(lancamentoFiltro.tipo){
            query = `${query} AND TIPO='${lancamentoFiltro.tipo}'`
        }
        if(lancamentoFiltro.descricao){
            query = `${query} AND descricao='${lancamentoFiltro.descricao}'`
        }
        if(lancamentoFiltro.categoria && lancamentoFiltro.categoria != "Selecione..."){
            query = `${query} AND descricao_categoria='${categorias[lancamentoFiltro.categoria - 1].descricao}'`
        }
        
        return query
    }
}
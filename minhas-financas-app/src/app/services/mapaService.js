export default class MapaService{
    aplicarFiltroMapa(lancamentoFiltro){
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
        if(lancamentoFiltro.categoria){
            query = `${query} AND id_categoria='${lancamentoFiltro.categoria}'`
        }
        
        return query
    }
}
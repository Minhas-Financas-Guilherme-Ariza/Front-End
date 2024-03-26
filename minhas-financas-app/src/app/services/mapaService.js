export default class MapaService{
    aplicarFiltroMapa(lancamentoFiltro){
        let query = `ano=${lancamentoFiltro.ano}`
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
        if(query === ""){
            const ano = new Date().getFullYear() 
            query = `ano = ${ano}`
        }
        return query
    }
}
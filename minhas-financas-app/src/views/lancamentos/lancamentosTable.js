import React from "react"
import currencyFormatter from 'currency-formatter'
import { obterListaMeses } from "../../app/services/obterListasDefault"
import { withRouter } from "react-router-dom"

const LancamentoTable = (props) => {
    const meses = obterListaMeses()

    const renderRows = () => {
        return props.lancamentos.map(lancamento => {
            return (
                <tr key={lancamento.id}>
                    <td className="align-middle" style={{ maxWidth: '250px' }}>{lancamento.descricao}</td>
                    <td className="align-middle  text-center" style={{ maxWidth: '250px' }}>{currencyFormatter.format(lancamento.valor, { locale: 'pt-BR' })}</td>
                    <td className="align-middle  text-center">{lancamento.tipo}</td>
                    <td className="align-middle  text-center">{meses[lancamento.mes].label}</td>
                    <td className="align-middle  text-center">{lancamento.status}</td>
                    {lancamento.categoria ?
                        <td className="align-middle  text-center">
                            <span className="badge rounded-pill bg-success text-light p-2">{lancamento.categoria.descricao}</span>
                        </td>
                        :
                        <td className="align-middle  text-center">Sem categoria</td>
                    }
                    <td className="align-middle  text-center">
                        <button title="Efetivar"
                            disabled={lancamento.status !== 'PENDENTE'}
                            onClick={e => props.alterarStatus(lancamento, 'EFETIVADO')}
                            className="btn btn-success"
                            type="button">
                            <i className="pi pi-check"></i>
                        </button>
                        <button title="Cancelar"
                            disabled={lancamento.status !== 'PENDENTE'}
                            onClick={e => props.alterarStatus(lancamento, 'CANCELADO')}
                            className="btn btn-warning"
                            type="button">
                            <i className="pi pi-times"></i>
                        </button>
                        <button title="Editar"
                            type="button"
                            className="btn btn-primary"
                            onClick={e => props.editAction(lancamento.id)}>
                            <i className="pi pi-pencil"></i>
                        </button>
                        <button title="Excluir"
                            type="button"
                            className="btn btn-danger"
                            onClick={e => props.deleteAction(lancamento)}>
                            <i className="pi pi-trash"></i>
                        </button>
                    </td>
                </tr>
            )
        })
    }

    return (
        <table className="table table-hover">
            <thead>
                <tr>
                    <th className="text-center" scope="col">Descrição</th>
                    <th className="text-center" scope="col">Valor</th>
                    <th className="text-center" scope="col">Tipo</th>
                    <th className="text-center" scope="col">Mês</th>
                    <th className="text-center" scope="col">Situação</th>
                    <th className="text-center" scope="col">Categoria</th>
                    <th className="text-center" scope="col">Ações</th>
                </tr>
            </thead>
            <tbody>
                {renderRows()}
            </tbody>
        </table>
    )
}
export default withRouter(LancamentoTable)
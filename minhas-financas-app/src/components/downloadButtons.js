import React from 'react'

function downloadButtons(props) {

    return (
        <>
            <button disabled={props.isDisabled} onClick={props.buscar} type="button" className="btn btn-success mx-1">
                <img src='/icons/Lupa.svg' alt="Lupa" />
                Buscar
            </button>
            <button disabled={props.isDisabled} onClick={props.preparaFormularioCadastro} type="button" className="btn btn-danger mx-1">
                <img src='/icons/plus.svg' alt="Sinal de soma" />
                Cadastrar
            </button>
            <button disabled={props.isDisabled} onClick={props.download} type="button" className="btn btn-info mx-1">
                <img src='/icons/downloadBranco.svg' alt="Ícone download" />
                Exportar Dados
            </button>
        </>
    )
}
export default downloadButtons
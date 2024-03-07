import React from 'react'

function downloadButtons(props) {

    return (
        <>
            <button disabled={props.isDisabled} onClick={props.buscar} type="button" className="btn btn-success ">
                <img src='/icons/Lupa.svg' className="mx-1" alt="Lupa" />
                Buscar
            </button>
            <button disabled={props.isDisabled} onClick={props.preparaFormularioCadastro} type="button" className="btn btn-danger">
                <img src='/icons/plus.svg' alt="Sinal de soma" />
                Cadastrar
            </button>
            <button disabled={props.isDisabled} onClick={props.download} type="button" className="btn btn-info">
                <img src='/icons/downloadBranco.svg' className="mx-1" alt="Ícone download" />
                Exportar Dados
            </button>
        </>
    )
}
export default downloadButtons;
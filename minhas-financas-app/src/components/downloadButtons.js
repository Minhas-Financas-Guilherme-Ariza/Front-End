import React from 'react'
import Lupa from "../icons/Lupa.svg"
import Plus from "../icons/plus.svg"
import DownloadBranco from "../icons/downloadBranco.svg" 

function downloadButtons(props) {

    return (
        <>
            <button disabled={props.isDisabled} onClick={props.buscar} type="button" className="btn btn-success mx-1">
                <img src={Lupa} alt="Lupa" />
                Buscar
            </button>
            <button disabled={props.isDisabled} onClick={props.preparaFormularioCadastro} type="button" className="btn btn-danger mx-1">
                <img src={Plus} alt="Sinal de soma" />
                Cadastrar
            </button>
            <button disabled={props.isDisabled} onClick={props.download} type="button" className="btn btn-info mx-1">
                <img src={DownloadBranco} alt="Ícone download" />
                Exportar Dados
            </button>
        </>
    )
}
export default downloadButtons
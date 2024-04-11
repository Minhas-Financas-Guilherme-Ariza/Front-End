import React from 'react'
import Lupa from "../icons/Lupa.svg"
import Plus from "../icons/plus.svg"
import DownloadBranco from "../icons/downloadBranco.svg" 

function downloadButtons(props) {

    return (
        <>
            <button disabled={props.isDisabled} onClick={props.buscar} type="button" className="btn btn-success" >
                <img src={Lupa} alt="Lupa" className='mr-1'/>
                Buscar
            </button>
            <button disabled={props.isDisabled} onClick={props.preparaFormularioCadastro} type="button" className="btn btn-danger " >
                <img src={Plus} alt="Sinal de soma" />
                Cadastrar
            </button>
            <button disabled={props.isDisabled} onClick={props.download} type="button" className="btn btn-info " >
                <img src={DownloadBranco} alt="Ícone download" className='mr-2' />
                Exportar Dados
            </button>
        </>
    )
}
export default downloadButtons
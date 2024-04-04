import React from 'react'
import XVermelho from '../icons/XVermelho.svg'

function arquivoSelecionado(props) {

    return (
        <>
            {props.showSizeError && (
                <li class="list-group-item-danger d-flex justify-content-between align-items-center m-3 p-3 rounded">
                    Arquivo muito grande! O tamanho máximo aceito é 15 MB.
                </li>
            )}
            <div className="card-body my-3 p-0 d-flex flex-row">
                <div className="mx-5">{props.nomeArquivo}</div>
                <div className="mx-5">{props.tamanhoArquivo}</div>
                <img role="button" src={XVermelho} alt="Ícone fechar" onClick={props.resetArquivoSelecionadoUpload} />
            </div>
        </>
    )
}
export default arquivoSelecionado
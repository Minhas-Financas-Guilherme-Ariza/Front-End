import React from 'react'

function arquivoSelecionado(props) {

    return (
        <label className="card-body p-0 mt-3">
            <input className="custom-file-input h-100 position-absolute" type="file" onChange={props.handleArquivoSelecionado} accept=".csv" />
            <h5 className="d-flex align-items-center mx-4"> Arraste e solte o arquivo aqui para fazer o upload!</h5>
        </label>
    )
}
export default arquivoSelecionado;
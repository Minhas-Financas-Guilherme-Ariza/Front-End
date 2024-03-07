import React from 'react'

function uploadButtons(props) {

    return (
        <>
            <button disabled={props.isDisabled} className=" btn btn-info text-white d-inline-flex align-items-center position-relative">
                <img src='/icons/SelectFile.svg' alt="Ícone selecionar arquivo" />
                Selecione o arquivo
                <input type="file" className="custom-file-input position-absolute w-100" onChange={props.handleArquivoSelecionado} accept=".csv" />
            </button>
            <button  disabled={props.isDisabled} onClick={props.handleUploadArquivo} className="btn btn-success text-white d-inline-flex align-items-center">
                <img src='/icons/Upload.svg' alt="Ícone upload" />
                Upload
            </button>
            <button  disabled={props.isDisabled}onClick={props.resetArquivoSelecionadoUpload} className="btn btn-danger text-white d-inline-flex align-items-center">
                <img src='/icons/XBranco.svg' alt="Ícone" />
                Cancelar
            </button>
        </>
    )
}
export default uploadButtons;
import React from 'react'
import SelectFile from '../icons/SelectFile.svg'
import Upload from '../icons/Upload.svg'
import XBranco from '../icons/XBranco.svg'

function uploadButtons(props) {

    return (
        <>
            <button disabled={props.isDisabled} className=" btn btn-info text-white d-inline-flex align-items-center position-relative">
                <img src={SelectFile} alt="Ícone selecionar arquivo" className='mr-1'/>
                Selecione o arquivo
                <input type="file" className="custom-file-input position-absolute w-100" onChange={props.handleArquivoSelecionado} accept=".csv" />
            </button>
            <button  disabled={props.isDisabled} onClick={props.handleUploadArquivo} className="btn btn-success text-white d-inline-flex align-items-center">
                <img src={Upload} alt="Ícone upload" className='mr-1'/>
                Upload
            </button>
            <button  disabled={props.isDisabled}onClick={props.resetArquivoSelecionadoUpload} className="btn btn-danger text-white d-inline-flex align-items-center">
                <img src={XBranco} alt="Ícone" />
                Cancelar
            </button>
        </>
    )
}
export default uploadButtons
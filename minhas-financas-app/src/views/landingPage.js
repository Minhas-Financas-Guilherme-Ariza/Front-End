import React from "react"
import Acessar from "../icons/Acessar.svg"

export default function LandingPage(props){
    const goToHomePage = () =>{
        props.history.push("/guilherme/home")
    }

    return(
        <div className="container text-center" >
            <h2>
                Bem vindo ao sistema Minhas Finanças!
            </h2>
            Esse é o seu sistema para controle de finanças pessoais, clique no botão para acessar o sistema:<br/><br/>
                <div className="offset-md-4 col-md-4">
                    <button  className="btn btn-info" onClick={goToHomePage}>
                        <img src={Acessar} />
                        Acessar
                    </button>

                </div>
        </div>
    )
}
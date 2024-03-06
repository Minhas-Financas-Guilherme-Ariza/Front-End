import React from "react";
import { } from 'react-router-dom'

import IconAcessar from "../svgs/Acessar.svg"

class LandingPage extends React.Component{

    goToHomePage = () =>{
        this.props.history.push("/home")
    }

    render(){
        return(
            <div className="container text-center" >
                <h2>
                    Bem vindo ao sistema Minhas Finanças!
                </h2>
                Esse é o seu sistema para controle de finanças pessoais, clique no botão para acessar o sistema:<br/><br/>

                    <div className="offset-md-4 col-md-4">
                        <button  className="btn btn-info" onClick={this.goToHomePage}>
                            <img src={IconAcessar} />
                            Acessar
                        </button>
                    </div>

            </div>
        )
    }

}

export default LandingPage
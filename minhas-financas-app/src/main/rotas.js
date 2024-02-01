import React from "react";
import Home from "../views/home";

import Login from"../views/login"
import CadastroUsuario from"../views/cadastroUsuario"


import { Route, Switch, HashRouter} from 'react-router-dom'

function Rotas(){
    return(
        <HashRouter>
            <Switch>
                <Route path="/login" component={Login}/>
                <Route path="/cadastro-usuarios" component={CadastroUsuario}/>
                <Route path="/home" component={Home}/>

            </Switch>
        </HashRouter>
    )
}

export default Rotas
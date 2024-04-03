import React from "react"
import Home from "../views/home"
import Login from"../views/login"
import CadastroUsuario from"../views/cadastroUsuario"
import ConsultaLancamentos from "../views/lancamentos/consulta-lancamentos"
import CadastroLancamentos from "../views/lancamentos/cadastro-lancamentos"
import LandingPage from "../views/landingPage"

import { Route, Switch, BrowserRouter, Redirect } from 'react-router-dom'
import { AuthConsumer } from '../main/provedorAutenticacao'

function RotaAutenticada( { component: Component, isUsuarioAutenticado,...props } ){
    return(
        <Route exact {...props} render={ () => {
            return (
                <Route {...props} render={ (componentProps) => {
                    if(isUsuarioAutenticado){
                        return (
                            <Component {...componentProps} />
                        )
                    }else{
                        return(
                            <Redirect to={ { pathname: '/guilherme/login', state: { from: componentProps.location } } } />
                        )
                    }
                }} />
            )
        }} />
    )
}

function Rotas(props){
    return(
        <BrowserRouter>
            <Switch> 
                <Route exact path="/">
                    <Redirect to="/guilherme" />
                </Route>
                <Route exact path="/guilherme" component={LandingPage}/>
                <Route exact path="/guilherme/login" component={Login}/>
                <Route exact path="/guilherme/cadastro-usuarios" component={CadastroUsuario}/>

                <RotaAutenticada isUsuarioAutenticado={props.isUsuarioAutenticado} path="/guilherme/home" component={Home}/>
                <RotaAutenticada isUsuarioAutenticado={props.isUsuarioAutenticado} path="/guilherme/consulta-lancamentos" component={ConsultaLancamentos}/>
                <RotaAutenticada isUsuarioAutenticado={props.isUsuarioAutenticado} path="/guilherme/cadastro-lancamentos/:id?" component={CadastroLancamentos}/>

            </Switch>
        </BrowserRouter>
    )
}

export default () => (
    <AuthConsumer>
        { (context) => (<Rotas isUsuarioAutenticado={context.isAutenticado} />) }
    </AuthConsumer>
)
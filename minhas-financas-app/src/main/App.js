import React from 'react'

import Rotas from './rotas'
import NavBar from '../components/navbar'
import 'toastr/build/toastr.min.js'
import ProvedorAutenticacao from './provedorAutenticacao'

import 'bootswatch/dist/flatly/bootstrap.css'
import '../custom.css'
import 'toastr/build/toastr.css'

import 'primereact/resources/themes/lara-light-blue/theme.css'
import 'primereact/resources/primereact.min.css'
import 'primeicons/primeicons.css'

import {PrimeReactProvider} from 'primereact/api'

class App extends React.Component {

  render() {

    return (
      <PrimeReactProvider>
        <ProvedorAutenticacao>
          <NavBar />
          <div className='container'>
            <Rotas />
          </div>
        </ProvedorAutenticacao>
      </PrimeReactProvider>

    )
  }

}

export default App
import './App.css'
import {Header} from "./components/Header/Header.tsx";
import {BestSellers} from "./components/BestSellers/BestSellers.tsx";

function App() {

  return (
    <div className={'сontainer'}>
      <Header/>
      <BestSellers />
    </div>
  )
}

export default App

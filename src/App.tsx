import { useState } from "react";
import { Header } from "./Components/Header"
import { NewServiceForm } from "./Components/NewServiceForm"
import { ServiceCard } from "./Components/ServiceCard"

function App() {
  
  const [nome, setNome] = useState("");
  const[aparelho, setAparelho] = useState("");
  const[defeito, setDefeito] = useState("");

  return (
    <>
      <Header/>
      <NewServiceForm/>
      <div className="bg-slate-900 min-h-screen">
        <div className="flex flex-wrap justify-center gap-20">
          <ServiceCard nome="Felipe" modelo="iphone 13 pro" defeito="Tela Quebrada"/>
          <ServiceCard nome="Zahara" modelo="S23 ultra" defeito="Display com defeito"/>
        </div>
      </div>
    </>
  )
}

export default App

import { useState } from "react";
import { Header } from "./Components/Header"
import { NewServiceForm } from "./Components/NewServiceForm"
import { ServiceCard } from "./Components/ServiceCard"
import type { ServiceOrder } from "./types/ServiceOrder";

function App() {
  
  const [services, setServices] = useState<ServiceOrder[]>([]);

  function atualizaServices(nome: string, modelo: string, estrago: string): void {
    const newService: ServiceOrder = {
      id: services.length + 1,
      cliente: nome,
      aparelho: modelo,
      defeito: estrago,
      status: true,
    }

    setServices([...services, newService]);
  }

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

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

  function toggleStatus(id: number) {
    const temp: ServiceOrder[] = [...services];
    for (let i = 0; i < temp.length; i++){
      if (id === temp[i].id) {
        temp[i].status = !temp[i].status;
        break;
      }
    }
    setServices(temp);
  }

  return (
    <>
      <Header/>
      <NewServiceForm onAddService={atualizaServices}/>
      <div className="bg-slate-900 min-h-screen">
        <div className="flex flex-wrap justify-center gap-20">
          {services.map((service) => (
            <ServiceCard
            key={service.id}
            nome={service.cliente}
            modelo={service.aparelho}
            defeito={service.defeito}
            status={service.status}
            onToggleStatus={() => toggleStatus(service.id)}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default App

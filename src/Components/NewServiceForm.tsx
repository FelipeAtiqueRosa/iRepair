import { useState } from "react";

interface NewServiceFormProps {
    onAddService: (nome: string, modelo: string, defeito: string) => void;
}

export function NewServiceForm({ onAddService }: NewServiceFormProps){
    const [nome, setNome] = useState("");
    const[aparelho, setAparelho] = useState("");
    const[defeito, setDefeito] = useState("");

     function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        onAddService(nome, aparelho, defeito);

        setNome("");
        setAparelho("");
        setDefeito("");
     }

    return(
        <form onSubmit={handleSubmit} className="flex justify-center gap-10 bg-amber-700 p-10">
            <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Digite seu nome: " className="text-xl bg-amber-50 placeholder:text-black p-4 text-black"/>
            <input type="text" value={aparelho} onChange={(e) => setAparelho(e.target.value)} placeholder="Digite seu aparelho: " className="text-xl bg-amber-50 placeholder:text-black p-4 text-black"/>
            <input type="text" value={defeito} onChange={(e) => setDefeito(e.target.value)} placeholder="Digite o defeito: " className="text-xl bg-amber-50 placeholder:text-black p-4 text-black"/>
            <button type="submit" className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600">Salvar</button>
        </form>
    );
}
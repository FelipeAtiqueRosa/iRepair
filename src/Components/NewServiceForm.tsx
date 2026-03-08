import { useState } from "react";

export function NewServiceForm(){
    const [nome, setNome] = useState("");
    const[aparelho, setAparelho] = useState("");
    const[defeito, setDefeito] = useState("");

    return(
        <form className="flex justify-center gap-10 bg-amber-700 p-10">
            <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Digite seu nome: " className="text-xl bg-amber-50 placeholder:text-black p-4"/>
            <input type="text" value={aparelho} onChange={(e) => setAparelho(e.target.value)} placeholder="Digite seu aparelho: " className="text-xl bg-amber-50 placeholder:text-black p-4"/>
            <input type="text" value={defeito} onChange={(e) => setDefeito(e.target.value)} placeholder="Digite o defeito: " className="text-xl bg-amber-50 placeholder:text-black p-4"/>
            <button type="submit">Salvar</button>
        </form>
    );
}
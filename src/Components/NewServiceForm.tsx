export function NewServiceForm(){
    return(
        <form className="flex justify-center gap-10 bg-amber-700 p-10">
            <input type="text" placeholder="Digite seu nome: " className="text-xl bg-amber-50 placeholder:text-black p-4"/>
            <input type="text" placeholder="Digite seu aparelho: " className="text-xl bg-amber-50 placeholder:text-black"/>
            <input type="text" placeholder="Digite o defeito: " className="text-xl bg-amber-50 placeholder:text-black"/>
            <button type="submit">Salvar</button>
        </form>
    );
}
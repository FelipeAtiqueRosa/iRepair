interface ServiceCardProps{
    nome: string;
    modelo: string;
    defeito: string;
    status: boolean;
    onToggleStatus : () => void;
}

export function ServiceCard({nome, modelo, defeito, status, onToggleStatus}: ServiceCardProps) {
    const statusOpacity = !status ? "opacity-25" : ""
    return(
        <div className={`bg-blue-500 border-3 border-slate-700 p-7 mt-10 ${statusOpacity}`}>
            <div className="text-4xl mb-5 border-b-2">
                <p><strong>Nome: </strong>{nome}</p>
            </div>

            <div className="text-lg flex flex-col gap-2">
                <p><strong>Modelo: </strong>{modelo}</p>
                <p><strong>Defeito: </strong>{defeito}</p>
                <button onClick={onToggleStatus} 
                className="bg-amber-500 text-black px-4 py-2 rounded">
                    {status ? "Finalizar" : "Reabrir"}
                </button>
            </div>
        </div>
    );
}
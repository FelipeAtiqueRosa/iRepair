interface ServiceCardProps{
    nome: string;
    modelo: string;
    defeito: string;
    status: string;
}

export function ServiceCard({nome, modelo, defeito, status}: ServiceCardProps) {
    return(
        <div className="bg-blue-500 border-3 border-slate-700 p-7 mt-10">
            <div className="text-4xl mb-5 border-b-2">
                <p><strong>Nome: </strong>{nome}</p>
            </div>

            <div className="text-lg flex flex-col gap-2">
                <p><strong>Modelo: </strong>{modelo}</p>
                <p><strong>Defeito: </strong>{defeito}</p>
                <p><strong>Status: </strong>{status} </p>
            </div>
        </div>
    );
}
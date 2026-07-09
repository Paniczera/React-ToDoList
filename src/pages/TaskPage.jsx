import { useSearchParams } from "react-router-dom";
import { ChevronLeftIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

function TaskPage() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams()
    const title = searchParams.get('title')
    const description = searchParams.get('description')
    return (
        <div className ="min-h-screen w-screen bg-slate-300 p-10 flex justify-center">
            <div className="w-[500px] space-y-4">
                <div className="flex justify-center relative mb-6">
                    <button 
                        className="size-10 absolute left-0 top-0 bottom-0 bg-slate-400 p-2 rounded-md text-white hover:bg-slate-500 transition-colors"
                        onClick={() => navigate(-1)}
                    >
                        <ChevronLeftIcon />
                    </button>

                    <h1 className= "text-3xl text-black-800 font-bold text-center"> 
                        Detalhes da Tarefa 
                    </h1>
                </div>
                <div className="p-4 bg-slate-200 rounded-md shadow">
                    <h2 className="text-xl font-semibold break-words">{title}</h2>
                    <p className="text-gray-700 break-words">{description}</p>
                </div>
            </div>
        </div>
    );
}

export default TaskPage;
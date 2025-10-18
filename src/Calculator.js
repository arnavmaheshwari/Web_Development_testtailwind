export default function Calculator() {
    return(
        <div className="grid gap-3 place-items-center font-[Helvetica]">
            <h1 className="text-7xl
                text-slate-800
                underline
                underline-offset-2
                ">
                Calculator
            </h1>
            <div className="flex flex-col justify-center h-max w-72 border-4 rounded-2xl border-slate-900 bg-black">
                <div  className="grid place-items-end text-white text-7xl pr-3">
                    <br />
                    0
                </div>
                <br />
                <div  className="flex justify-around text-white">
                    <button className="border-0 rounded-full text-black h-10 w-10 bg-gray-300 hover:bg-gray-200">
                        AC
                    </button>
                    <button className="border-0 rounded-full text-black h-10 w-10 bg-gray-300 hover:bg-gray-200">
                        ±
                    </button>
                    <button className="border-0 rounded-full text-black h-10 w-10 bg-gray-300 hover:bg-gray-200">
                        %
                    </button>
                    <button className="border-0 rounded-full h-10 w-10 bg-amber-500 hover:bg-amber-300">
                        ÷
                    </button>
                </div>
                <br />
                <div className="flex justify-around text-white">
                    <button className="border-0 rounded-full h-10 w-10 bg-gray-600 hover:bg-gray-500">
                        7
                    </button>
                    <button className="border-0 rounded-full h-10 w-10 bg-gray-600 hover:bg-gray-500">
                        8
                    </button>
                    <button className="border-0 rounded-full h-10 w-10 bg-gray-600 hover:bg-gray-500">
                        9
                    </button>
                    <button className="border-0 rounded-full h-10 w-10 bg-amber-500 hover:bg-amber-300">
                        x
                    </button>
                </div>
                <br />
                <div  className="flex justify-around text-white">
                    <button className="border-0 rounded-full h-10 w-10 bg-gray-600 hover:bg-gray-500">
                        4
                    </button>
                    <button className="border-0 rounded-full h-10 w-10 bg-gray-600 hover:bg-gray-500">
                        5
                    </button>
                    <button className="border-0 rounded-full h-10 w-10 bg-gray-600 hover:bg-gray-500">
                        6
                    </button>
                    <button className="border-0 rounded-full h-10 w-10 bg-amber-500 hover:bg-amber-300">
                        -
                    </button>
                </div>
                <br />
                <div  className="flex justify-around text-white">
                    <button className="border-0 rounded-full h-10 w-10 bg-gray-600 hover:bg-gray-500">
                        1
                    </button>
                    <button className="border-0 rounded-full h-10 w-10 bg-gray-600 hover:bg-gray-500">
                        2
                    </button>
                    <button className="border-0 rounded-full h-10 w-10 bg-gray-600 hover:bg-gray-500">
                        3
                    </button>
                    <button className="border-0 rounded-full h-10 w-10 bg-amber-500 hover:bg-amber-300">
                        +
                    </button>
                </div>
                <br />
                <div  className="flex justify-around text-white">
                    <button className="flex items-start border-0 rounded-full bg-gray-600 hover:bg-gray-500 h-10 w-28 pl-3 pt-1.5">
                        0
                    </button>
                    <button className="border-0 rounded-full h-10 w-10 bg-gray-600 hover:bg-gray-500">
                        .
                    </button>
                    <button className="border-0 rounded-full h-10 w-10 bg-amber-500 hover:bg-amber-300">
                        =
                    </button>
                </div>
            </div>
        </div>
    )
}
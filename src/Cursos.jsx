import React from "react";
import reactIcon from "./assets/react.svg";

function Cursos() {
    return (
        <div className="flex justify-center items-center min-h-screen mt-6">
            <main className="pt-1 text-white font-bold text-lg sm:text-xl w-full max-w-5xl">
                <h2 className="mb-4 hover:scale-105 transition-transform">
                    Tecnologías que uso
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 w-full">
                    
                    <a
                        href="https://es.react.dev/"
                        className="relative group rounded-3xl overflow-hidden 
                        bg-gradient-to-br from-cyan-900 via-cyan-700 to-cyan-500 flex flex-col items-start transition-transform 
                        hover:scale-105 hover:contrast-125
                        col-span-1 sm:col-span-2 md:col-span-2
                        p-6 sm:p-7 min-h-[160px] sm:min-h-[180px]"
                    >
                        <span className="absolute bottom-2 left-3 font-bold text-2xl drop-shadow">
                            React.js
                        </span>
                        <img
                            src={reactIcon}
                            alt="React logo"
                            className="absolute -right-2 -bottom-2 -rotate-6 group-hover:-rotate-12 group-hover:scale-125 transition-transform size-20 sm:size-24 md:size-28 pointer-events-none select-none"
                        />
                    </a>
                    <div
                        className="relative group rounded-3xl overflow-hidden 
                        bg-gradient-to-tl from-red-300 via-red-400 to-red-600 
                        flex flex-col items-start transition-transform 
                        hover:scale-105 col-span-1 sm:col-span-2 md:col-span-1
                        p-6 sm:p-7 min-h-[160px] sm:min-h-[180px]">
                        <span className="absolute bottom-2 left-3 font-bold text-2xl drop-shadow">
                            HTML
                        </span>
                        <img
                            src="https://img.icons8.com/color/96/html-5--v1.png"
                            alt="HTML logo"
                            className="absolute -right-2 -bottom-2 -rotate-6 
                        group-hover:-rotate-12 group-hover:scale-125 
                        transition-transform size-20 sm:size-24 md:size-28 
                        pointer-events-none select-none"
                        />
                    </div>
                    <div className="rounded-3xl bg-zinc-800/50 min-h-[160px] sm:min-h-[180px]" />
                </div>
            </main>
        </div>
    );
}

export default Cursos;
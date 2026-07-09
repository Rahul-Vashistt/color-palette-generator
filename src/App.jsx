import { useEffect, useState } from "react";
import generateRandNum from "./utils/randNumGen";
import Swatch from "./Components/SwatchBuilder";
import { RotateCcw, Sparkles, Lock, LockOpen } from 'lucide-react';
import { ToastContainer } from "react-toastify";

const colorObjs = [
        {id: crypto.randomUUID(), hexcode: "#f6f581", isLocked: false},
        {id: crypto.randomUUID(), hexcode: "#f7169c", isLocked: false},
        {id: crypto.randomUUID(), hexcode: "#52b8b2", isLocked: false},
        {id: crypto.randomUUID(), hexcode: "#5f00d8", isLocked: false},
        {id: crypto.randomUUID(), hexcode: "#2b2e60", isLocked: false},
    ]

export default function App() {

    const [ paletteList, setPaletteList ] = useState(() => {
        try{
            const stored = localStorage.getItem("palettes");
            return stored ? JSON.parse(stored) : colorObjs
        } catch {
            return colorObjs
        }
    });
    
    const [ history, setHistory ] = useState(() => {
        try {
            const stored = localStorage.getItem("history");
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });

    const hasLocked = paletteList.some(palette => palette.isLocked);

    const randHex = () => {
        return generateRandNum(0, 16777215).toString(16).padStart(6, '0');
    }

    const toggleLock = (id) => {
        setPaletteList(prevPalette => 
            prevPalette.map(palette =>
                palette.id === id 
                ? {...palette, isLocked: !palette.isLocked}
                : palette
            )
        )
    }
    
    const generateNewColors = () => {
        const newPaletteList = paletteList.map(palette => {
            if(palette.isLocked) return palette;

            const newHex = randHex();
            return {...palette, hexcode:`#${newHex}`};
        });

        setHistory(prevHistory => (
            [structuredClone(paletteList), ...prevHistory].slice(0,5)
        ));
        setPaletteList(newPaletteList);
    }

    const unlockAll = () => {
        setPaletteList(prevPalette => 
            prevPalette.map(palette =>
                palette.isLocked 
                ? {...palette, isLocked:false}
                : palette
            )
        )
    }

    const lockAll = () => {
        setPaletteList(prevPalette => 
            prevPalette.map(palette =>
                !palette.isLocked
                ? {...palette, isLocked:true}
                : palette
            )
        )
    }

    const reset = () => {
        setPaletteList(colorObjs);
        setHistory([]);
    }

    useEffect(() => {
        const handleKeyPress = e => {
            if(e.code === "Space") {
                e.preventDefault();
                generateNewColors();
            }       
        }

        localStorage.setItem("palettes", JSON.stringify(paletteList))
        localStorage.setItem("history", JSON.stringify(history))

        window.addEventListener("keydown", handleKeyPress)
        return () => window.removeEventListener("keydown", handleKeyPress)
    },[paletteList, history]);


    return (
        <main className="min-h-screen bg-white">
            <ToastContainer/>
            <header className="flex flex-col items-center">
                <h1 
                className="px-3 pt-3 font-bold text-xl md:text-3xl
                bg-linear-to-r from-purple-500 via-pink-500 to-blue-500 bg-clip-text text-transparent 
                opacity-75 hover:opacity-100 hover:scale-[1.02] hover:font-bold transition-all duration-300 
                cursor-default"
                >
                    Generate Beautiful Colors
                </h1>
                <p className="mt-1 text-xs md:text-sm opacity-75 
                hover:opacity-100 hover:scale-[1.02] hover:font-bold transition-all duration-300 
                cursor-default">
                    press 'Generate' button or{" "}
                    <kbd 
                    className="bg-gray-700 text-white px-2 py-1 rounded"
                    >
                        Spacebar
                    </kbd>{" "} to generate new palette
                </p>
            </header>

            <section className="flex items-center justify-center md:gap-4 flex-col md:flex-row">
                <button
                    onClick={reset}
                    className="flex items-center justify-center bg-slate-700 md:my-5 mt-5 mb-2.5 px-3 py-2 text-white rounded hover:bg-slate-800 hover:scale-[1.01] active:scale-95 w-5/12 md:w-xs transition duration-200 ease-in-out cursor-pointer"
                >  
                    <RotateCcw className="p-0.5"/>
                    Reset
                </button>

                <button
                    onClick={generateNewColors}
                    className="group flex items-center justify-center bg-linear-to-r  from-violet-600 via-fuchsia-500 to-sky-500 md:my-5 mb-2.5 px-3 py-2 text-white rounded hover:shadow-lg hover:scale-[1.01] active:scale-95 w-5/12 md:w-md transition duration-200 ease-in-out cursor-pointer"
                >  
                    <Sparkles className="p-0.5"/>
                    Generate
                </button>

                {hasLocked
                    ?   (
                        <button
                            onClick={unlockAll}
                            className="flex items-center justify-center bg-green-700 md:my-5 mb-5 px-3 py-2 text-white rounded hover:bg-green-800 hover:scale-[1.01] active:scale-95 w-5/12 md:w-xs transition duration-200 ease-in-out cursor-pointer"
                        >  
                            <LockOpen className="p-0.5"/>
                            Unlock All
                        </button>
                        )
                    :   (
                        <button
                            onClick={lockAll}
                            className="flex items-center justify-center bg-orange-700 md:my-5 mb-5 px-3 py-2 text-white rounded hover:bg-orange-600 hover:scale-[1.01] active:scale-95 w-5/12 md:w-xs transition duration-200 ease-in-out cursor-pointer"
                        >  
                            <Lock className="p-0.5"/>
                            Lock All
                        </button>
                        )   
                }
            </section>

            <section>
                <div className="grid md:grid-cols-5">
                    {paletteList.map(palette => (
                        <Swatch key={palette.id} palette={palette} onToggleLock={toggleLock}/>
                    ))}
                </div>
            </section>

            <section>
                {history.length > 0 && (
                    <div className="flex flex-col items-center">
                        <h4 className="text-xs md:text-sm mt-3 border-b font-semibold">--Recent Palettes--</h4>
                        <p className="text-xs text-slate-700 mt-1 font-semibold">-Top 5-</p>
                        <div className="flex flex-col gap-2 py-1">
                            {history.map((colorObj, indexRow) => (
                                <button
                                    onClick={() => setPaletteList(colorObj)}
                                    key={indexRow}
                                    className="flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition duration-200"
                                >
                                    {colorObj.map((color) => (
                                        <div
                                            key={color.id}
                                            className="w-9 h-6 rounded"
                                            style={{backgroundColor: color.hexcode}}
                                        ></div>
                                    ))}
                                </button>
                            ))}
                        </div>  
                    </div>    
                )}
            </section>
        </main>
    )
}
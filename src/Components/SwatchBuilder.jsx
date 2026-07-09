import { Lock, LockOpen } from 'lucide-react';
import copyToClipboard from '../utils/copyToClipboard';

export default function Swatch({ palette, onToggleLock }) {
    const {id, hexcode, isLocked } = palette;

    return (
        <div
        className="group relative md:min-h-150 h-38 flex items-end overflow-visible"
        style={{backgroundColor: hexcode}}
        onClick={() => copyToClipboard(hexcode)}
        >
            {isLocked
                ? (
                    <button
                    title='Unlock Color'
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggleLock(id)
                    }}
                    >
                        <Lock
                        className="absolute top-4 right-4 md:opacity-0 
                                        group-hover:opacity-100 w-8 h-8 p-1.5
                                        transition-all duration-200
                                      bg-red-500 text-white 
                                        md:p-2.5 md:m-2.5 md:w-10 md:h-10 rounded
                                        hover:scale-[1.04] active:scale-90"
                        />
                    </button>)
                : (
                    <button
                    title='Lock Color'
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggleLock(id)
                    }}>
                        <LockOpen
                        className="absolute top-4 right-4 md:opacity-0 
                                        group-hover:opacity-100 w-8 h-8 p-1.5
                                        transition-all duration-200
                                      bg-green-500 text-white 
                                        md:p-2.5 md:m-2.5 md:w-10 md:h-10 rounded
                                        hover:scale-[1.04] active:scale-90"
                        />
                    </button>
                )}

            <span 
                className="bg-black/40 w-full md:py-5 py-1 md:opacity-0 md:group-hover:opacity-100 absolute transition-opacity duration-200">
                <p 
                    className="text-white font-mono text-xs text-center"
                >
                    {hexcode}
                </p>
            </span>
        </div>
    )
}
import React, { useRef } from 'react';

const Search = ({inputValue}) => {
    const inputRef = useRef(null);
    const keyupData = () =>{
        const value = inputRef.current.value;
        inputValue(value);
    }
    
    return (
        <div className="flex flex-col sm:flex-row gap-3">
            <input
                type="text"
                ref={inputRef}
                placeholder="Search for a word..."
                className="flex-1 px-4 py-3 bg-white/20 border border-white/30 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-400 placeholder-gray-200 text-white text-lg"
            />
            <button
            onClick={keyupData}
                className="group relative flex items-center gap-1 px-9 font-semibold text-[16px] text-lime-400 border-4 border-transparent rounded-full shadow-[0_0_0_2px_#adff2f] cursor-pointer overflow-hidden bg-inherit transition-all duration-500 ease-in-out hover:rounded-xl hover:text-gray-900 hover:shadow-[0_0_0_12px_transparent] active:scale-95 active:shadow-[0_0_0_4px_#adff2f]">

                <svg viewBox="0 0 24 24"
                    className="absolute w-6 fill-lime-400 -left-1/4 z-10 transition-all duration-700 ease-in-out group-hover:left-4 group-hover:fill-gray-900"
                    xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z">
                    </path>
                </svg>

                <span
                    className="relative z-10 -translate-x-3 transition-transform duration-700 ease-in-out group-hover:translate-x-3">Modern
                    Button</span>

                <span
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 bg-white/20  border border-white/30 rounded-full opacity-0 transition-all duration-700 ease-in-out group-hover:w-[220px] group-hover:h-[220px] group-hover:opacity-100">
                </span>

                <svg viewBox="0 0 24 24"
                    className="absolute right-4 w-6 fill-lime-400 z-10 transition-all duration-700 ease-in-out group-hover:right-[-25%] group-hover:fill-gray-900"
                    xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z">
                    </path>
                </svg>

            </button>
        </div>
    );
};

export default Search;
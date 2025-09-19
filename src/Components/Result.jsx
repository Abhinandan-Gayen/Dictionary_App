import React from 'react';

const Result = ({DataValue}) => {
    if (!DataValue) {
        return
    } else {
        return (
            <div className="mt-8 p-6 rounded-xl bg-white/10 border border-white/20">
                <p>
                    <strong className="font-bold text-purple-300">Word: </strong>
                    {DataValue[0]?.word}
                </p>
                <p className="mt-3 text-gray-200 text-base leading-relaxed">
                    <strong className="text-purple-300">Meaning:</strong> {DataValue[0]?.meanings[0]?.definitions[0]?.definition}
                </p>
                <p className="mt-2 text-gray-300 text-base">
                    <strong className="text-purple-300">Example:</strong> {DataValue[0]?.meanings[2]?.definitions[4]?.example || "No example found"}
                </p>
            </div>
        );
    }
};

export default Result;
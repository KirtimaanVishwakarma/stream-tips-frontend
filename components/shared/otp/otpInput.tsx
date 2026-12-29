import React from 'react'

interface OtpInputInterface {
    value: string,
    index: number,
    inputs: string[],
    setInputs: React.Dispatch<React.SetStateAction<string[]>>,
    inputsRef: React.RefObject<HTMLInputElement[]>,
    length: number
}

const OtpInput = ({ index, value, inputs, setInputs, inputsRef, length }: OtpInputInterface) => {
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (
            e.key === "Backspace" &&
            index > 0 &&
            !inputs[index] &&
            inputsRef.current[index - 1]
        ) {
            inputsRef.current[index - 1].focus();
        }
    }
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputVal = e.target.value.trim();
        if (isNaN(Number(inputVal))) return;
        const lastVal = inputVal[inputVal.length - 1] ?? '';

        const inputClone = [...inputs];
        inputClone[index] = lastVal;
        setInputs(inputClone);
        if (index < length - 1 && lastVal && inputsRef.current[index + 1]) {
            inputsRef.current[index + 1].focus();
        }
    }

    const handleClick = (idx: number) => {
        inputsRef.current[idx]?.setSelectionRange(1, 1);
    };

    return (
        <input
            type="text"
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onClick={() => handleClick(index)}
            ref={(el) => {
                if (el) inputsRef.current[index] = el
            }}
            className='w-14 text-base aspect-square text-center border border-surface-container-highest bg-surface-container-low rounded-md outline-none focus:border-primary focus:ring-1 focus:ring-primary'
        />
    )
}

export default OtpInput

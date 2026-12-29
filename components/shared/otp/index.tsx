"use client"
import React, { useEffect } from 'react'
import OtpInput from './otpInput';

const Otp = ({length=4}) => {
    const [inputs, setInputs] = React.useState(Array(length).fill(''))
    const inputsRef = React.useRef<HTMLInputElement[]>([]);
    useEffect(() => {
        inputsRef.current[0]?.focus();
    }, [])
    useEffect(()=>{
    const pastOtps=(e: ClipboardEvent)=>{
        const otp = e.clipboardData?.getData('text');
        if(otp && isNaN(Number(otp)) || otp?.length !==length) return;
        const otpInputs = otp.split("")
        setInputs(otpInputs)
        inputsRef.current[length - 1]?.focus();
    }
    window.addEventListener("paste",pastOtps)
    return ()=> window.removeEventListener("paste", pastOtps)
},[])
  return (
    <section className='flex justify-center gap-4 w-full'>
      {inputs.map((value, index) => (
        <OtpInput
         key={index}
         value={value}
         index={index}
         inputs={inputs}
         setInputs={setInputs}
         inputsRef={inputsRef}
         length={length}
        />
      ))}
    </section>
  )
}

export default Otp

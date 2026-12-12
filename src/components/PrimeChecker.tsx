import { useState } from "react";
import{isPrime} from '../lib/isPrime'
export function PrimeChecker(){
    const[input,setInput]=useState('')
    const[message,setMessage]=useState('')
    function handleSubmit(e:React.FormEvent){
        e.preventDefault();
        if(input.trim()===''){
            setMessage('Masukkan angka dulu')
            return
        }
        const n = Number(input)
        if(Number.isNaN(n)){
            setMessage('masukkan angka yang valid')
            return
        }
        if (isPrime(n)){
            setMessage(`${n} adalah bilangan prima`)
        }
        else{
            setMessage(`${n} bukan bilangan prima`)
        }


    }
    return(
        <form className="card" onSubmit={handleSubmit}>
            <label htmlFor="angka">Masukkan angka</label>
            <input onChange={e=>setInput(e.target.value)} id="angka" value={input}></input>
            <button type="submit">check</button>
            <p className="result">{message}</p>
        </form>
    )
}
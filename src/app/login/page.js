"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage(){
//Para guardar datos de cada campo
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [error,setError] = useState("")

    const router = useRouter()

    const handleLogin = async () => {

        setError("")
//fetch = petición al backend
        const res = await fetch("/api/login",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({email,password})
       })

       const data = await res.json()

       if(!res.ok){
        setError(data.message)
        return
       }
       router.push("/dashboard")
    }

    return(
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-xl shadow-lg w-96">
                
                <h1 className="text-2xl font-bold text-center mb-6">
                    Login
                </h1>

                {
                    error && (
                        <div className="bg-red-100 text-red-600 p-2 mb-4 rounded text-sm">
                            {error}          
                        </div>
                    )
                }

                <input 
                    type="email"
                    placeholder="Email"
                    className="w-full border p-2 mb-4 rounded"
                    onChange={(e)=>setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full border p-2 mb-4 rounded"
                    onChange={(e)=>setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                    > 
                    Iniciar Sesión                    
                </button>

            </div>

        </div>
    )
} 
import React, { useState } from "react";
import Swal from "sweetalert2";

export const useLogin = () => { 
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')

    async function handleLogin(event: React.FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault()

        console.log('deklarasi event')

        const token: string | null = localStorage.getItem('token')
        const currentEmail: string | null = localStorage.getItem('currentEmail')

        console.log('melakukan handle')
        
        try {
            const response = await fetch('http://localhost:5000/api/authentication/login', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ email, password, currentEmail })
            })

            console.log('melakukan response')

            const data = await response.json()
            console.log(data)

            if (response.ok) {

                localStorage.setItem("token", data.token)
                localStorage.setItem("userId",data.id)
                localStorage.setItem("username", data.username)
                localStorage.setItem("currentEmail", data.email)

                console.log(data)

                Swal.fire({
                    title: "Berhasil Login",
                    icon: "success",
                    showCancelButton: true,
                    cancelButtonText: "Tutup",
                }).then((value) => {
                    if (value.isDismissed) {
                        window.location.href = '/dashboard'
                    }
                })
            }

            console.log(data)
        } catch (error: any) {
            Swal.fire({
                title: 'Terjadi Kesalahan',
                text: error.message,
                icon: 'error',
                timer: 2000,
                showCancelButton: true,
                cancelButtonText: "Tutup",
            })
        }
    }

    return {
        handleLogin,
        setEmail,
        setPassword
    }
}

export const useSignin = () => {
    const [username, setUsername] = useState<string>('')
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')

    async function handleSignin(event: any): Promise<void>{
        event.preventDefault();
        
        try {
            const response = await fetch('http://localhost:5000/api/authentication/signin', {
                method: "POST",
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({ username, email, password })
            })

            const data = await response.json()

            if (response.ok) {

                localStorage.setItem("token", data.token)
                localStorage.setItem("userId",data.id)
                localStorage.setItem("username", data.username)
                localStorage.setItem("currentEmail", data.email)

                Swal.fire({
                    title: "Berhasil Login",
                    icon: "success",
                    timer: 2000,
                    showCancelButton: true,
                    cancelButtonText: "Tutup",
                }).then((value) => {
                    if (value.isDismissed) {
                        window.location.href = '/dashboard'
                    }
                })
            }

            console.log(data)            
        } catch(error: any) {
            Swal.fire({
                title: 'Terjadi Kesalahan',
                text: error.message,
                icon: 'error',
                timer: 2000,
                showCancelButton: true,
                cancelButtonText: "Tutup",
            })
        }
    }

    return {
        handleSignin,
        setUsername,
        setEmail,
        setPassword
    }
}
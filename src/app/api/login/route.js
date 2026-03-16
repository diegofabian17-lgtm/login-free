export const runtime = "nodejs"

//Importa la conexion con la BD
import { prisma } from "../../../lib/prisma"
//Para enviar respuestas HTTP
import { NextResponse } from "next/server"

console.log("DATABASE_URL:", process.env.DATABASE_URL)

export async function POST(req) {
    //Lee y obtiebe los datos ingresados
    const body = await req.json()
    //Busqueda BD campo unico
    const user = await prisma.user.findUnique({
        where: { email: body.email }
    })

    //Validacion
    if (!user || user.password !== body.password){
        return NextResponse.json(
            { message: "Credenciales incorrectas"},
            { status: 401 }
        )
    }

    return NextResponse.json({ message: "Login correcto" })
}
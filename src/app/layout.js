import { title } from "process";
import "./global.css"

export const metadata = {
    title: "Login App",
    description: "Proyecto login con Next.js y Prisma",
}

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body>
                {children}
            </body>
        </html>
    )
}
import type {Metadata} from "next";import "./globals.css";
export const metadata:Metadata={title:"Church Youth Congress",description:"Church Youth Congress mobile management"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"/><body>{children}</body></html>}

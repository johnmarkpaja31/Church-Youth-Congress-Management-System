import {redirect} from "next/navigation";import {readSession} from "@/lib/session";export default async function Home(){const u=await readSession();redirect(u?"/dashboard":"/login");}

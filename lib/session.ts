import {SignJWT,jwtVerify} from "jose";import {cookies} from "next/headers";
const name="cyc_mobile_session";
function secret(){const s=process.env.SESSION_SECRET;if(!s||s.length<32)throw new Error("SESSION_SECRET must be at least 32 characters");return new TextEncoder().encode(s);}
export type UserSession={id:string;name:string;email:string;role:"main_admin"|"church_coordinator";churchId:string;churchName:string};
export async function setSession(u:UserSession){const token=await new SignJWT({...u}).setProtectedHeader({alg:"HS256"}).setSubject(u.id).setIssuedAt().setExpirationTime("8h").sign(secret());(await cookies()).set(name,token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:28800});}
export async function readSession():Promise<UserSession|null>{const token=(await cookies()).get(name)?.value;if(!token)return null;try{const {payload}=await jwtVerify(token,secret());return {id:String(payload.sub),name:String(payload.name),email:String(payload.email),role:payload.role as UserSession["role"],churchId:String(payload.churchId),churchName:String(payload.churchName)};}catch{return null;}}
export async function clearSession(){(await cookies()).delete(name);}

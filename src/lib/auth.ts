import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
const secret=new TextEncoder().encode(process.env.SESSION_SECRET||"dev-only-change-this-session-secret-please-2026");
export async function setSession(payload:{id:string;role:"cliente"|"assistente"|"admin"}){const token=await new SignJWT(payload).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime("7d").sign(secret);cookies().set("bua_session",token,{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",path:"/",maxAge:60*60*24*7});}
export async function getSession(){const token=cookies().get("bua_session")?.value;if(!token)return null;try{return (await jwtVerify(token,secret)).payload as {id:string;role:"cliente"|"assistente"|"admin"}}catch{return null;}}
export function clearSession(){cookies().delete("bua_session");}

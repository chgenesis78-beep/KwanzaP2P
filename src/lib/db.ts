import fs from "node:fs/promises";
import path from "node:path";
import bcrypt from "bcryptjs";

export type PaymentMethod = "IBAN"|"EXPRESS"|"REFERENCIA"|"PayPay"|"E-Kwanza"|"Unitel Money";
export type OrderStatus = "pendente"|"validado"|"concluido"|"rejeitado";
export type User = {id:string;role:"cliente"|"assistente";name:string;phone:string;email:string;province:string;wallet:string;network:"TRC20"|"BEP20"|"Polygon";passwordHash:string;createdAt:string};
export type Assistant = {id:string;name:string;email:string;passwordHash:string;createdAt:string};
export type Order = {id:string;clientId:string|null;clientName:string;clientPhone:string;amountUsdt:number;amountAoa:number;rate:number;method:PaymentMethod;wallet:string;network:string;proof:string;status:OrderStatus;txHash:string;createdAt:string;updatedAt:string;createdBy:string};
export type Recovery = {id:string;userId:string;email:string;createdAt:string;sent:boolean};
export type Store = {config:{rate:number;notice:string;payments:Record<string,string>;updatedAt:string};users:User[];assistants:Assistant[];orders:Order[];recoveries:Recovery[]};
const defaultStore:Store={config:{rate:1200,notice:"Confirma sempre os dados de pagamento antes de transferir.",payments:{titular:"BinanceUSDT Angola",iban:"",express:"",entidade:"",referencia:"",paypay:"",ekwanza:"",unitel:""},updatedAt:new Date().toISOString()},users:[],assistants:[],orders:[],recoveries:[]};
const file=()=>process.env.VERCEL?"/tmp/binance-usdt-angola-db.json":path.join(process.cwd(),"data","store.json");
let queue=Promise.resolve();
async function ensure(){const p=file();await fs.mkdir(path.dirname(p),{recursive:true});try{await fs.access(p)}catch{await fs.writeFile(p,JSON.stringify(defaultStore,null,2));}}
export async function readStore():Promise<Store>{await ensure();const raw=await fs.readFile(file(),"utf8");return {...defaultStore,...JSON.parse(raw)} as Store;}
export async function writeStore(data:Store){await ensure();const task=queue.then(()=>fs.writeFile(file(),JSON.stringify(data,null,2)));queue=task.catch(()=>{});await task;}
export async function mutateStore<T>(fn:(db:Store)=>T|Promise<T>):Promise<T>{const db=await readStore();const result=await fn(db);await writeStore(db);return result;}
export const uid=()=>crypto.randomUUID();
export const hashPassword=(p:string)=>bcrypt.hash(p,12);
export const verifyPassword=(p:string,h:string)=>bcrypt.compare(p,h);
export const SUPER_ADMIN_EMAIL=process.env.SUPER_ADMIN_EMAIL||"admin@binanceusdtangola.local";
export const SUPER_ADMIN_PASSWORD=process.env.SUPER_ADMIN_PASSWORD||"TrocaEstaSenha!2026";
export const SUPER_ADMIN_PIN=process.env.SUPER_ADMIN_PIN||"739164";
export function publicUser(u:User){const {passwordHash,...safe}=u;return safe;}

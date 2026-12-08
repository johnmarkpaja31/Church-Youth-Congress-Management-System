import {Pool} from "pg";
const g=globalThis as unknown as {pool?:Pool};
export const pool=g.pool??new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.DATABASE_URL?.includes("localhost")?false:{rejectUnauthorized:false},max:5});
if(process.env.NODE_ENV!=="production")g.pool=pool;
export async function sql<T extends import("pg").QueryResultRow=import("pg").QueryResultRow>(q:string,v:unknown[]=[]){if(!process.env.DATABASE_URL)throw new Error("DATABASE_URL is not configured");return pool.query<T>(q,v);}

import { NextResponse } from "next/server";
import { cookies } from 'next/headers';

export async function GET(request: Request) {

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
        return NextResponse.json(
            { message: "Unauthorized" },
            { status: 401 }
        );
    }

    const res = await fetch(`${process.env.BACKEND_URL}/api/auth/me`, {
        method: "GET",
        headers:{
            "Authorization": `Bearer ${token}`,
        }
    })

    const result = await res.json();


    return NextResponse.json(result,{
        status: res.status,
    })
    
} 
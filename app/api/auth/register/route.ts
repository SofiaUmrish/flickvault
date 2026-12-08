import { NextResponse } from "next/server";
import { cookies } from 'next/headers';

export async function POST(request: Request) {
    const reqBody = await request.json();

    const res = await fetch(`${process.env.BACKEND_URL}/api/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body:JSON.stringify(reqBody)
    })

    const result = await res.json();

    if(res.ok === false){
        return NextResponse.json(result, {
            status: res.status,
        })
    }

    const cookieStore = await cookies();

    cookieStore.set('token', result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
    });
    

    return NextResponse.json(result.user,{
        status: 201,
    })
}
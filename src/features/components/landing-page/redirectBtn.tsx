"use client";
import { useRouter } from "next/navigation";



export default function RedirectToDashboard() {
    const router = useRouter();
    
    return (
       <button className="border-none h-10 p-2 bg-black text-amber-200 font-semibold cursor-pointer" onClick={() => router.push("/dashboard")}>Go to Dashboard</button>

    );
};
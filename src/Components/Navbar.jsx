"use client";

import Link from "next/link";
import { useState } from "react";
import { Avatar, Button } from "@heroui/react";
import {
    Home,
    BookOpen,
    PlusCircle,
    LayoutDashboard,
    LogIn,
    UserPlus,
    LogOut,
} from "lucide-react";
import { signOut } from "better-auth/api";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function Navbar() {
    // fake auth state (replace with real auth later)

    // const router = useRouter();

    const {
        data: session,
    } = authClient.useSession()

    const user = session?.user;
    console.log(user);

    const handeleLogOut = async () => {
        await authClient.signOut();
    }



    // const handleLogOut = async () => {
    //     await signOut();
    //     router.push('/')
    // }

    return (
        <nav className="w-full border-b bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

                {/* LEFT: Logo */}
                <div className="text-xl font-bold text-blue-600">
                    <Link href="/">IDOLMAN</Link>
                </div>

                {/* MIDDLE: Menu */}
                <div className="hidden md:flex items-center gap-6 font-medium text-gray-700">
                    <Link href="/" className="flex items-center gap-1 hover:text-blue-600">
                        <Home size={18} /> Home
                    </Link>

                    <Link href="/courses" className="flex items-center gap-1 hover:text-blue-600">
                        <BookOpen size={18} /> Courses
                    </Link>

                    <Link href="/add-course" className="flex items-center gap-1 hover:text-blue-600">
                        <PlusCircle size={18} /> Add Course
                    </Link>

                    <Link href="/dashboard" className="flex items-center gap-1 hover:text-blue-600">
                        <LayoutDashboard size={18} /> Dashboard
                    </Link>
                </div>

                {/* RIGHT: Auth Buttons */}
                <div className="flex items-center gap-3">
                    {!user ? (
                        <>
                            <Link href={'/login'}>
                                <Button
                                    variant="light"
                                    startContent={<LogIn size={18} />}
                                    onClick={() => setIsLoggedIn(true)}
                                >
                                    Login
                                </Button>
                            </Link>

                            <Link href={'/register'}>
                                <Button
                                    color="primary"
                                    startContent={<UserPlus size={18} />}
                                >
                                    Register
                                </Button>
                            </Link>

                        </>
                    ) : (

                        <div className="flex items-center gap-4">
                            <Avatar>
                                <Avatar.Image alt="John Doe" src={user?.image} />
                                <Avatar.Fallback>{user.name.charAt(0)}</Avatar.Fallback>
                            </Avatar>
                            <Button
                                variant="danger"
                                startContent={<LogOut size={18} />}
                                onClick={handeleLogOut}
                            >
                                Logout
                            </Button>
                        </div>

                    )}
                </div>
            </div>
        </nav>
    );
}
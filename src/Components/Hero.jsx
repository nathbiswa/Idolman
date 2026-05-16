"use client";

import { Button } from "@heroui/react";
import { ArrowRight, PlayCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative w-full min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-100 overflow-hidden">

            {/* Background Glow */}
            <div className="absolute w-[500px] h-[500px] bg-blue-400 opacity-20 blur-3xl rounded-full top-[-100px] left-[-100px]" />
            <div className="absolute w-[400px] h-[400px] bg-purple-400 opacity-20 blur-3xl rounded-full bottom-[-100px] right-[-100px]" />

            <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">

                {/* LEFT */}
                <div className="space-y-6 z-10">
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight text-gray-800">
                        Learn. Build. Grow with{" "}
                        <span className="text-blue-600">Idoleman</span>
                    </h1>

                    <p className="text-gray-600 text-lg max-w-lg">
                        Upgrade your skills with modern courses, build real-world projects,
                        and unlock your full potential with Idoleman.
                    </p>

                    <div className="flex gap-4 flex-wrap">
                        <Button
                            as={Link}
                            href="/courses"
                            color="primary"
                            size="lg"
                            endContent={<ArrowRight size={18} />}
                        >
                            Explore Courses
                        </Button>

                        <Button
                            variant="bordered"
                            size="lg"
                            startContent={<PlayCircle size={18} />}
                        >
                            Watch Demo
                        </Button>
                    </div>
                </div>

                {/* RIGHT */}
                <div className="relative z-10">
                    <Image
                        src="https://illustrations.popsy.co/gray/web-development.svg"
                        alt="Hero"
                        height={400}
                        width={4000}
                        className="w-full max-w-md mx-auto animate-float"
                    />
                </div>
            </div>
        </section>
    );
}
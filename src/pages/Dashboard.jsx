
import React, { useState, useEffect } from "react";
import BookCard from "../BookCard";

function Dashboard() {

    const [displayedText, setDisplayedText] = useState(0);

    const text = "Welcome to NeonBook";

    useEffect(() => {

        const interval = setInterval(() => {

            setDisplayedText((prev) => {

                if (prev >= text.length) {
                    clearInterval(interval);
                    return prev;
                }

                return prev + 1;

            });

        }, 85);

        return () => clearInterval(interval);

    }, []);

    return (
        <div className="w-full min-h-screen bg-transparent flex items-center justify-center">

            <h1 className="text-4xl md:text-5xl font-extrabold
                bg-gradient-to-r from-violet-400 via-purple-400 to-cyan-400
                bg-clip-text text-transparent
                drop-shadow-[0_0_15px_rgba(139,92,246,0.4)]">

                {text.split("").slice(0, displayedText).map((letter, index) => (

                    <span key={index} className="letter-appear">
                        {letter}
                    </span>

                ))}

                <span className="text-cyan-400 animate-pulse">|</span>

            </h1>

            <BookCard />
        </div>
    );
}

export default Dashboard;
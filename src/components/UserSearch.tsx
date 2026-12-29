"use client";

import React, { useEffect, useRef, useState } from "react";

import { useRouter } from "next/navigation";

const MINIMUM_ID = 1e13;

function UserSearch() {
    const router = useRouter();
    const inputField = useRef<HTMLInputElement>(null);
    const [error, setError] = useState<{ status: boolean; message: string }>({
        status: false,
        message: "",
    });

    const handleClick = (e: React.FormEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (inputField.current !== null) {
            const currentValue = BigInt(inputField.current.value || "0");
            if (currentValue > MINIMUM_ID) {
                router.push(`/${currentValue}`);
            } else {
                setError({
                    status: true,
                    message: "Please make sure that the ID is valid.",
                });
            }
        }
    };

    useEffect(() => {
        if (error.status) {
            setTimeout(() => {
                setError({ status: false, message: "" });
            }, 5000);
        }
    }, [error]);

    return (
        <div className="pt-16 md:pt-24">
            <div className="max-w-md mx-auto">
                <h1 className="text-2xl md:text-3xl font-semibold text-white text-center mb-2">
                    Look up a Tatsu user
                </h1>
                <p className="text-tatsuGray-light text-sm text-center mb-8">
                    Enter a Discord User ID to view their stats
                </p>
                <form>
                    <div className="flex gap-2">
                        <input
                            type="number"
                            placeholder="User ID"
                            id="search"
                            className={`flex-1 bg-white/5 border rounded-lg px-4 py-2.5 text-white placeholder:text-tatsuGray-light focus:outline-none focus:border-tatsuGreen transition-colors ${
                                error.status
                                    ? "border-tatsuError"
                                    : "border-white/10"
                            }`}
                            ref={inputField}
                        />
                        <button
                            type="submit"
                            onClick={(e) => handleClick(e)}
                            className="bg-tatsuGreen hover:bg-tatsuGreen-dark text-white font-medium px-5 py-2.5 rounded-lg transition-colors"
                        >
                            Search
                        </button>
                    </div>
                    {error.status && (
                        <p className="text-tatsuError text-sm mt-2">
                            {error.message}
                        </p>
                    )}
                </form>
            </div>
        </div>
    );
}

export default UserSearch;

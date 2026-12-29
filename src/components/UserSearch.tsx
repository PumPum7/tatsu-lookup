"use client";

import React, { useEffect, useRef, useState } from "react";

import { useRouter } from "next/navigation";
import SearchIcon from "@components/icons/SearchIcon";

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
        <div className="flex justify-center pt-6">
            <form className="w-full max-w-md px-4">
                <label
                    htmlFor="search"
                    className="block text-sm font-semibold uppercase tracking-wider text-tatsuGray-light mb-2"
                >
                    User ID
                </label>
                <div
                    className={`flex items-center gap-2 rounded-full bg-white/5 border-2 px-4 py-1.5 transition-colors focus-within:border-tatsuGreen ${
                        error.status
                            ? "border-tatsuError"
                            : "border-transparent"
                    }`}
                >
                    <SearchIcon className="w-5 h-5 text-tatsuGray-light shrink-0" />
                    <input
                        type="number"
                        placeholder="284015928401928402"
                        id="search"
                        className="w-full bg-transparent text-white placeholder:text-tatsuGray-light/60 outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        ref={inputField}
                    />
                    <button
                        type="submit"
                        onClick={(e) => handleClick(e)}
                        className="shrink-0 rounded-full bg-tatsuGreen px-5 py-1.5 font-semibold text-white hover:opacity-80 transition-opacity outline-none"
                    >
                        search
                    </button>
                </div>
                {error.status ? (
                    <p className="text-tatsuError pt-2 text-sm">
                        {error.message}
                    </p>
                ) : (
                    ""
                )}
            </form>
        </div>
    );
}

export default UserSearch;

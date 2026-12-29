"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import SearchIcon from "@components/icons/SearchIcon";

function UserSearch() {
    const router = useRouter();
    const [invalid, setInvalid] = useState(false);
    const input = useRef<HTMLInputElement>(null);

    return (
        <form
            role="search"
            className="mx-auto mb-5 max-w-2xl sm:mb-8"
            onSubmit={(event) => {
                event.preventDefault();
                const value = input.current?.value.trim() ?? "";
                const id = /^\d+$/.test(value) ? BigInt(value) : 0n;
                if (id <= 10_000_000_000_000n) {
                    setInvalid(true);
                    input.current?.focus();
                    return;
                }
                router.push(`/${id}`);
            }}
        >
            <div
                className={`flex items-center gap-2 rounded-2xl border bg-tatsuGray-dark p-1.5 pl-3 sm:gap-3 sm:pl-5 ${invalid ? "border-red-400" : "border-white/15 focus-within:border-tatsu-level"}`}
            >
                <SearchIcon className="size-5 shrink-0 text-tatsuGray-light max-[350px]:hidden" />
                <input
                    ref={input}
                    inputMode="numeric"
                    placeholder="Discord user ID"
                    aria-label="Discord user ID"
                    aria-invalid={invalid}
                    aria-describedby={invalid ? "search-error" : undefined}
                    onChange={() => setInvalid(false)}
                    className="h-11 min-w-0 flex-1 text-base outline-none placeholder:text-tatsuGray-light"
                />
                <button className="h-11 cursor-pointer rounded-xl bg-tatsu-level px-4 font-bold text-emerald-950 transition-colors hover:bg-emerald-300 sm:px-7">
                    Search
                </button>
            </div>
            {invalid && (
                <p
                    id="search-error"
                    role="alert"
                    className="mt-2 px-2 text-sm text-red-300"
                >
                    Enter a valid numeric Discord user ID.
                </p>
            )}
        </form>
    );
}

export default UserSearch;

import React from "react";
import Link from "next/link";

import GithubIcon from "@components/icons/GithubIcon";
import SearchIcon from "@components/icons/SearchIcon";
import FavoriteIcon from "@components/icons/FavoriteIcon";

const GITHUB_URL = "https://github.com/PumPum7/tatsu-lookup";

function Header() {
    return (
        <header className="border-b border-white/10 bg-tatsuGray-dark">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-3 py-2 sm:px-6 sm:py-3 lg:px-10">
                <Link
                    href="/"
                    className="flex items-center gap-2 text-lg font-bold tracking-tight sm:text-2xl"
                >
                    <SearchIcon className="size-8 rounded-xl bg-tatsu-level p-1.5 text-tatsuGray-dark sm:size-10 sm:p-2" />
                    Tatsu Lookup
                </Link>
                <div className="flex items-center gap-1 sm:gap-4">
                    <Link
                        href="/favorites"
                        className="flex min-h-11 min-w-11 items-center justify-center gap-2 text-sm font-semibold hover:text-tatsu-level"
                        aria-label="Favorites"
                    >
                        <FavoriteIcon className="sm:scale-85" />
                        <span className="hidden sm:inline">Favorites</span>
                    </Link>
                    <a
                        href={GITHUB_URL}
                        rel="noopener noreferrer"
                        target="_blank"
                        aria-label="GitHub"
                        className="grid size-11 place-items-center hover:text-tatsu-level"
                    >
                        <GithubIcon />
                    </a>
                </div>
            </nav>
        </header>
    );
}

export default Header;

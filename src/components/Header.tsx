import React from "react";
import Link from "next/link";

import GithubIcon from "@components/icons/GithubIcon";
import SearchIcon from "@components/icons/SearchIcon";
import FavoriteIcon from "@components/icons/FavoriteIcon";

const GITHUB_URL = "https://github.com/PumPum7/tatsu-lookup";

function Header() {
    return (
        <header className="border-b border-white/10">
            <div className="mx-auto max-w-2xl px-4 h-16 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2.5">
                    <SearchIcon className="w-5 h-5 text-tatsuGreen" />
                    <span className="text-lg font-semibold text-white">
                        Tatsu Lookup
                    </span>
                </Link>
                <nav className="flex items-center gap-1">
                    <Link
                        href="/favorites"
                        className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                        title="Favorites"
                    >
                        <FavoriteIcon filled className="w-5 h-5" />
                    </Link>
                    <a
                        href={GITHUB_URL}
                        rel="noopener noreferrer"
                        target="_blank"
                        className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                        title="Github"
                    >
                        <GithubIcon className="w-5 h-5" />
                    </a>
                </nav>
            </div>
        </header>
    );
}

export default Header;

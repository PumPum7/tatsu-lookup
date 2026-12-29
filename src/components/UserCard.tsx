"use client";

import Image from "next/image";
import { UserProfile } from "tatsu";

import FavoriteIcon from "@components/icons/FavoriteIcon";
import ShareIcon from "@components/icons/ShareIcon";
import UserStats from "@components/UserStats";
import { useFavorites } from "@hooks/useFavorites";
import { useState } from "react";

function UserCard({ userProfile }: { userProfile: UserProfile }) {
    const { isFavorite, addFavorite, removeFavorite } = useFavorites();
    const [showShareTooltip, setShowShareTooltip] = useState(false);
    const favorite = isFavorite(userProfile.id);
    const avatar = userProfile.avatar_url.replace(
        /(\/embed\/avatars\/\d+)$/,
        "$1.png"
    );

    const handleFavoriteClick = () => {
        if (favorite) {
            removeFavorite(userProfile.id);
        } else {
            addFavorite(userProfile.id);
        }
    };

    const handleShare = async () => {
        const url = `${window.location.origin}/${userProfile.id}`;

        if (navigator.share) {
            try {
                await navigator.share({
                    title: `${userProfile.username}'s Tatsu Profile`,
                    text: `Check out ${userProfile.username}'s Tatsu profile!`,
                    url: url,
                });
            } catch {
                await copyToClipboard(url);
            }
        } else {
            await copyToClipboard(url);
        }
    };

    const copyToClipboard = async (text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setShowShareTooltip(true);
            setTimeout(() => setShowShareTooltip(false), 2000);
        } catch {
            // Silently fail - user will not see the tooltip
        }
    };

    return (
        <article className="rounded-3xl border border-white/10 bg-tatsuGray-dark p-3 shadow-xl shadow-black/10 sm:p-5 lg:p-7">
            <div className="mb-4 flex items-center gap-2.5 sm:mb-6 sm:gap-5">
                <Image
                    src={avatar}
                    alt=""
                    width={88}
                    height={88}
                    className="size-14 shrink-0 rounded-full object-cover sm:size-20 lg:size-22"
                />
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h2 className="text-xl font-bold tracking-tight wrap-anywhere sm:text-3xl">
                            {userProfile.username}
                        </h2>
                        {userProfile.subscription_type > 0 && (
                            <span className="rounded-full bg-tatsu-supporter/10 px-2 py-1 text-[11px] leading-none font-semibold text-orange-300 sm:text-xs">
                                Supporter
                                {"+".repeat(userProfile.subscription_type - 1)}
                            </span>
                        )}
                    </div>
                    {userProfile.title && (
                        <p className="mt-0.5 text-sm wrap-anywhere text-slate-300 sm:text-base">
                            {userProfile.title}
                        </p>
                    )}
                    <p className="mt-1 font-mono text-xs wrap-anywhere text-tatsuGray-light sm:text-sm">
                        {userProfile.id}
                    </p>
                </div>
                <div className="flex shrink-0 flex-col gap-1 sm:flex-row sm:gap-2">
                    <button
                        onClick={handleFavoriteClick}
                        className="grid size-11 cursor-pointer place-items-center rounded-xl bg-white/5 text-amber-300 hover:bg-white/10"
                        aria-label={
                            favorite
                                ? "Remove from favorites"
                                : "Add to favorites"
                        }
                    >
                        <FavoriteIcon filled={favorite} />
                    </button>
                    <div className="relative">
                        <button
                            onClick={handleShare}
                            className="grid size-11 cursor-pointer place-items-center rounded-xl bg-white/5 text-tatsu-level hover:bg-white/10"
                            aria-label="Share profile"
                        >
                            <ShareIcon />
                        </button>
                        {showShareTooltip && (
                            <div
                                role="status"
                                className="absolute top-full right-0 z-10 mt-1 rounded-lg bg-tatsuGray px-3 py-2 text-sm whitespace-nowrap"
                            >
                                Copied to clipboard!
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <UserStats userProfile={userProfile} />
        </article>
    );
}

export default UserCard;

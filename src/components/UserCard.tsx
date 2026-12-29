"use client";

import Image from "next/image";
import { UserProfile } from "tatsu";

import GratipayIcon from "@components/icons/GratipayIcon";
import FavoriteIcon from "@components/icons/FavoriteIcon";
import ShareIcon from "@components/icons/ShareIcon";
import UserStats from "@components/UserStats";
import { useFavorites } from "@hooks/useFavorites";
import { useState } from "react";

function UserCard({ userProfile }: { userProfile: UserProfile }) {
    const { isFavorite, addFavorite, removeFavorite } = useFavorites();
    const [showShareTooltip, setShowShareTooltip] = useState(false);

    const handleFavoriteClick = () => {
        if (isFavorite(userProfile.id)) {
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
        <div className="rounded-2xl bg-tatsuGray-dark p-4 md:p-6 md:w-3/4 w-11/12 mt-6 mx-auto text-white flex flex-col gap-4">
            <div className="flex items-center gap-4">
                <Image
                    src={userProfile.avatar_url}
                    alt="profile picture"
                    width={80}
                    height={80}
                    className="rounded-full w-16 h-16 md:w-20 md:h-20"
                />
                <div className="flex-1 min-w-0">
                    {userProfile.title && (
                        <p className="text-xs uppercase tracking-wider text-tatsuGray-light truncate">
                            {userProfile.title}
                        </p>
                    )}
                    <p className="text-xl md:text-2xl font-bold truncate">
                        {userProfile.username}
                    </p>
                    <p className="text-sm text-tatsuGray-light truncate">
                        {userProfile.id}
                    </p>
                    {userProfile.subscription_type > 0 && (
                        <p className="text-tatsu-supporter flex items-center gap-1 font-semibold text-sm">
                            <GratipayIcon className="w-4 h-4" /> Supporter
                            {"+".repeat(userProfile.subscription_type - 1)}
                        </p>
                    )}
                </div>
                <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                    <button
                        onClick={handleFavoriteClick}
                        className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
                        aria-label={
                            isFavorite(userProfile.id)
                                ? "Remove from favorites"
                                : "Add to favorites"
                        }
                    >
                        <FavoriteIcon
                            filled={isFavorite(userProfile.id)}
                            className="text-yellow-400 hover:scale-110 transition-transform"
                        />
                    </button>
                    <div className="relative">
                        <button
                            onClick={handleShare}
                            className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
                            aria-label="Share profile"
                        >
                            <ShareIcon className="text-tatsuGreen hover:scale-110 transition-transform" />
                        </button>
                        {showShareTooltip && (
                            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-tatsuGray px-2 py-1 rounded text-sm">
                                Copied to clipboard!
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <UserStats userProfile={userProfile} />
        </div>
    );
}

export default UserCard;

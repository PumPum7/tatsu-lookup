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
    const subscriptionType = userProfile.subscription_type;
    let subscriptionColor = "text-tatsu-tier1";

    if (subscriptionType === 3) {
        subscriptionColor = "text-tatsu-tier3";
    } else if (subscriptionType === 2) {
        subscriptionColor = "text-tatsu-tier2";
    }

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
        <div className="mt-8 border border-white/10 rounded-xl bg-white/[0.02]">
            <div className="p-6">
                {/* User info header */}
                <div className="flex items-start gap-4">
                    <Image
                        src={userProfile.avatar_url}
                        alt="profile picture"
                        width={64}
                        height={64}
                        className="rounded-full w-16 h-16"
                    />
                    <div className="flex-1 min-w-0">
                        {userProfile.title && (
                            <p className="text-sm text-tatsuGray-light truncate">
                                {userProfile.title}
                            </p>
                        )}
                        <h2 className="text-xl font-semibold text-white truncate">
                            {userProfile.username}
                        </h2>
                        <p className="text-tatsuGray-light text-sm font-mono">
                            {userProfile.id}
                        </p>
                        {userProfile.subscription_type > 0 && (
                            <div className="inline-flex items-center gap-1.5 mt-2 text-tatsu-supporter text-sm">
                                <GratipayIcon className="w-4 h-4" />
                                <span className="font-medium">
                                    Supporter{" "}
                                    {"+".repeat(userProfile.subscription_type - 1)}
                                </span>
                            </div>
                        )}
                    </div>
                    <div className="flex gap-1">
                        <button
                            onClick={handleFavoriteClick}
                            className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-colors"
                            aria-label={
                                isFavorite(userProfile.id)
                                    ? "Remove from favorites"
                                    : "Add to favorites"
                            }
                        >
                            <FavoriteIcon
                                filled={isFavorite(userProfile.id)}
                                className={`w-5 h-5 ${
                                    isFavorite(userProfile.id)
                                        ? "text-yellow-400"
                                        : ""
                                }`}
                            />
                        </button>
                        <div className="relative">
                            <button
                                onClick={handleShare}
                                className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-colors"
                                aria-label="Share profile"
                            >
                                <ShareIcon className="w-5 h-5" />
                            </button>
                            {showShareTooltip && (
                                <div className="absolute -top-9 right-0 whitespace-nowrap bg-tatsuGray-dark border border-white/10 px-3 py-1.5 rounded-lg text-sm">
                                    Copied!
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <hr className="border-white/10 my-6" />

                {/* Stats */}
                <UserStats
                    userProfile={userProfile}
                    subscriptionColor={subscriptionColor}
                />
            </div>
        </div>
    );
}

export default UserCard;

import { UserProfile } from "tatsu";

import CoinsIcon from "@components/icons/CoinsIcon";
import StarIcon from "@components/icons/StarIcon";

function calculateXPForLevel(level: number): number {
    return Math.floor((level * level * 625) / 9);
}

function UserStats({
    userProfile,
    subscriptionColor,
}: {
    userProfile: UserProfile;
    subscriptionColor: string;
}) {
    const {
        credits,
        subscription_type,
        subscription_renewal,
        experience,
        reputation,
        level,
        tokens,
    } = userProfile;

    // Calculate XP progress
    const currentLevelXP = calculateXPForLevel(level);
    const nextLevelXP = calculateXPForLevel(level + 1);
    const xpProgress = Math.min(
        100,
        Math.max(
            0,
            ((experience - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100
        )
    );
    const xpToNext = nextLevelXP - experience;

    return (
        <div className="space-y-5">
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <div>
                    <p className="text-tatsuGray-light text-xs uppercase tracking-wider mb-1">
                        Wallet
                    </p>
                    <p className="text-white font-medium">
                        ¥ {credits.toLocaleString("en-US")}{" "}
                        <span className="text-tatsuGray-light text-sm font-normal">
                            credits
                        </span>
                    </p>
                </div>
                <div>
                    <p className="text-tatsuGray-light text-xs uppercase tracking-wider mb-1">
                        Tokens
                    </p>
                    <p className="text-tatsu-tokens font-medium flex items-center gap-1.5">
                        <CoinsIcon className="w-4 h-4" />
                        {tokens.toLocaleString("en-US")}
                    </p>
                </div>
                <div>
                    <p className="text-tatsuGray-light text-xs uppercase tracking-wider mb-1">
                        Reputation
                    </p>
                    <p className="text-tatsu-rep font-medium flex items-center gap-1.5">
                        <StarIcon className="w-4 h-4" />
                        {reputation.toLocaleString("en-US")}
                    </p>
                </div>
                <div>
                    <p className="text-tatsuGray-light text-xs uppercase tracking-wider mb-1">
                        Subscription
                    </p>
                    {subscription_type > 0 ? (
                        <p className="font-medium">
                            <span className={subscriptionColor}>
                                Tier {subscription_type}
                            </span>
                            <span className="text-tatsuGray-light text-sm font-normal">
                                {" "}
                                ·{" "}
                                {subscription_renewal
                                    ? new Date(
                                          subscription_renewal
                                      ).toLocaleDateString("en-US", {
                                          month: "short",
                                          day: "numeric",
                                          year: "numeric",
                                      })
                                    : "Unknown"}
                            </span>
                        </p>
                    ) : (
                        <p className="text-tatsuGray-light">None</p>
                    )}
                </div>
            </div>

            {/* Level progress */}
            <div>
                <div className="flex justify-between items-baseline mb-2">
                    <p className="text-tatsuGray-light text-xs uppercase tracking-wider">
                        Level {level}
                    </p>
                    <p className="text-tatsuGray-light text-xs">
                        {xpToNext.toLocaleString("en-US")} XP to next
                    </p>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <div
                        style={{ width: `${xpProgress}%` }}
                        className="h-full bg-tatsuGreen rounded-full transition-all duration-500"
                    />
                </div>
                <div className="text-tatsuGray-light text-xs mt-1.5 flex justify-between">
                    <span>{experience.toLocaleString("en-US")} XP</span>
                    <span>{nextLevelXP.toLocaleString("en-US")} XP</span>
                </div>
            </div>
        </div>
    );
}

export default UserStats;

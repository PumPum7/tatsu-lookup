import type { ReactNode } from "react";
import { UserProfile } from "tatsu";

function calculateXPForLevel(level: number): number {
    return Math.floor((level * level * 625) / 9);
}

function Tile({
    label,
    value,
    color,
    children,
}: {
    label: string;
    value?: string;
    color?: string;
    children?: ReactNode;
}) {
    return (
        <div className="rounded-2xl bg-white/5 p-4 md:p-5 flex flex-col justify-between gap-2">
            {children ?? (
                <p className={`text-2xl md:text-3xl font-bold ${color ?? ""}`}>
                    {value}
                </p>
            )}
            <p className="text-xs uppercase tracking-wider text-tatsuGray-light">
                {label}
            </p>
        </div>
    );
}

function LevelRing({ level, progress }: { level: number; progress: number }) {
    const radius = 44;
    const circumference = 2 * Math.PI * radius;
    const clamped = Math.max(0, Math.min(100, progress));

    return (
        <div className="relative w-28 h-28 shrink-0">
            <svg viewBox="0 0 104 104" className="w-full h-full -rotate-90">
                <circle
                    cx="52"
                    cy="52"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-white/10"
                />
                <circle
                    cx="52"
                    cy="52"
                    r={radius}
                    fill="none"
                    stroke="rgb(52 211 153)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={
                        circumference - (clamped / 100) * circumference
                    }
                    className="transition-all duration-500"
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-tatsu-level">
                    {level}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-tatsuGray-light">
                    Level
                </span>
            </div>
        </div>
    );
}

function UserStats({ userProfile }: { userProfile: UserProfile }) {
    const {
        credits,
        subscription_type,
        subscription_renewal,
        experience,
        reputation,
        level,
        tokens,
    } = userProfile;

    const currentLevelXP = calculateXPForLevel(level);
    const nextLevelXP = calculateXPForLevel(level + 1);
    const xpProgress =
        ((experience - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
    const xpToNext = nextLevelXP - experience;

    let tierColor = "text-tatsu-tier1";
    if (subscription_type === 3) {
        tierColor = "text-tatsu-tier3";
    } else if (subscription_type === 2) {
        tierColor = "text-tatsu-tier2";
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <Tile label="Credits" color="text-tatsu-tokens">
                <p className="text-2xl md:text-3xl font-bold text-tatsu-tokens">
                    ¥ {credits.toLocaleString("en-US")}
                </p>
            </Tile>
            <Tile label="Reputation" color="text-tatsu-rep">
                <p className="text-2xl md:text-3xl font-bold text-tatsu-rep">
                    {reputation.toLocaleString("en-US")}
                </p>
            </Tile>
            <Tile label="Tokens">
                <p className="text-2xl md:text-3xl font-bold text-white/85">
                    {tokens.toLocaleString("en-US")}
                </p>
            </Tile>
            <Tile label="Total XP">
                <p className="text-2xl md:text-3xl font-bold text-tatsu-exp">
                    {experience.toLocaleString("en-US")}
                </p>
            </Tile>
            <Tile label={`XP to Level ${level + 1}`}>
                <p className="text-2xl md:text-3xl font-bold text-white/85">
                    {xpToNext.toLocaleString("en-US")}
                </p>
            </Tile>
            <Tile label="Subscription">
                {subscription_type > 0 ? (
                    <>
                        <p
                            className={`text-2xl md:text-3xl font-bold ${tierColor}`}
                        >
                            Tier {subscription_type}
                        </p>
                        <p className="text-xs text-tatsuGray-light -mt-1">
                            ends{" "}
                            {subscription_renewal
                                ? new Date(subscription_renewal).toDateString()
                                : "unknown"}
                        </p>
                    </>
                ) : (
                    <p className="text-lg md:text-xl font-semibold text-tatsuGray-light">
                        Not a supporter
                    </p>
                )}
            </Tile>
            <div className="rounded-2xl bg-white/5 p-4 md:p-5 col-span-2 md:col-span-3 flex items-center gap-4">
                <LevelRing level={level} progress={xpProgress} />
                <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                        <span className="text-tatsu-exp font-semibold">
                            Level {level}
                        </span>
                        <span className="text-sm text-tatsuGray-light">
                            {Math.max(0, Math.round(xpProgress))}%
                        </span>
                    </div>
                    <div className="overflow-hidden h-2.5 mt-2 rounded-full bg-tatsuGray">
                        <div
                            style={{
                                width: `${Math.max(0, Math.min(100, xpProgress))}%`,
                            }}
                            className="h-full rounded-full bg-tatsu-exp transition-all duration-500"
                        />
                    </div>
                    <p className="text-sm text-tatsuGray-light mt-2">
                        {experience.toLocaleString("en-US")} /{" "}
                        {nextLevelXP.toLocaleString("en-US")} XP
                    </p>
                </div>
            </div>
        </div>
    );
}

export default UserStats;

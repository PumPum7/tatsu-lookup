import type { ReactNode } from "react";
import type { UserProfile } from "tatsu";
import CoinsIcon from "@components/icons/CoinsIcon";
import StarIcon from "@components/icons/StarIcon";
import GratipayIcon from "@components/icons/GratipayIcon";

function calculateXPForLevel(level: number): number {
    return Math.ceil((level * level * 625) / 9);
}

function Tile({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div className="@container flex min-w-0 flex-col justify-center gap-1.5 rounded-2xl bg-white/5 px-3 py-4 sm:gap-3 sm:p-5 lg:min-h-36 xl:p-6">
            <dt className="text-[11px] font-semibold tracking-wider text-slate-300 uppercase sm:text-xs">
                {label}
            </dt>
            <dd className="flex flex-wrap items-center gap-x-2 text-[clamp(1rem,16cqw,2.25rem)] leading-tight font-bold tracking-tight wrap-anywhere">
                {children}
            </dd>
        </div>
    );
}

function UserStats({ userProfile }: { userProfile: UserProfile }) {
    const {
        credits,
        subscription_type: tier,
        subscription_renewal: renewal,
        experience,
        reputation,
        level,
        tokens,
    } = userProfile;
    const currentXP = calculateXPForLevel(level);
    const nextXP = calculateXPForLevel(level + 1);
    const progress = ((experience - currentXP) / (nextXP - currentXP)) * 100;
    const tierColor = [
        "",
        "text-tatsu-tier1",
        "text-tatsu-tier2",
        "text-tatsu-tier3",
    ][tier];

    return (
        <div className="grid grid-cols-2 gap-2.5 tabular-nums sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            <div className="col-span-full flex items-center justify-center gap-3 rounded-2xl border border-tatsu-level/20 bg-tatsu-level/8 p-3 sm:gap-5 sm:p-5 lg:col-span-1 lg:row-span-2 lg:flex-col lg:gap-4">
                <div className="relative grid size-20 shrink-0 place-items-center sm:size-26 lg:size-36 xl:size-40">
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 100 100"
                        className="absolute inset-0 size-full -rotate-90 fill-none stroke-7"
                    >
                        <circle
                            cx="50"
                            cy="50"
                            r="45"
                            className="stroke-white/10"
                        />
                        <circle
                            cx="50"
                            cy="50"
                            r="45"
                            pathLength="100"
                            strokeDasharray={`${progress} 100`}
                            strokeLinecap="round"
                            className="stroke-tatsu-level"
                        />
                    </svg>
                    <div className="text-center">
                        <p className="text-[10px] font-semibold tracking-wider text-emerald-100 uppercase sm:text-xs">
                            Level
                        </p>
                        <p className="text-xl leading-tight font-bold text-tatsu-level sm:text-3xl lg:text-4xl">
                            {level}
                        </p>
                    </div>
                </div>
                <div className="w-full min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-x-1 text-xs font-semibold sm:text-sm">
                        <span>To level {level + 1}</span>
                        <span className="text-tatsu-level">
                            {Math.floor(progress)}%
                        </span>
                    </div>
                    <progress
                        aria-label={`Progress to level ${level + 1}`}
                        max={100}
                        value={progress}
                        className="my-2 block h-2 w-full appearance-none overflow-hidden rounded-full bg-white/10 [&::-moz-progress-bar]:bg-tatsu-level [&::-webkit-progress-bar]:bg-transparent [&::-webkit-progress-value]:bg-tatsu-level"
                    />
                    <p className="text-xs text-slate-300 sm:text-sm lg:text-center">
                        {experience.toLocaleString("en-US")} /{" "}
                        {nextXP.toLocaleString("en-US")} XP
                    </p>
                </div>
            </div>
            <dl className="contents">
                <Tile label="Credits">
                    <span className="text-amber-300">
                        ¥ {credits.toLocaleString("en-US")}
                    </span>
                </Tile>
                <Tile label="Tokens">
                    <CoinsIcon className="size-[0.8em] text-sky-300" />
                    {tokens.toLocaleString("en-US")}
                </Tile>
                <Tile label="Reputation">
                    <StarIcon className="size-[0.9em] text-tatsu-rep" />
                    {reputation.toLocaleString("en-US")}
                </Tile>
                <Tile label="Total XP">
                    <span className="text-tatsu-level">
                        {experience.toLocaleString("en-US")}
                    </span>
                </Tile>
                <Tile label={`XP to level ${level + 1}`}>
                    {(nextXP - experience).toLocaleString("en-US")}
                </Tile>
                <Tile label="Subscription">
                    {tier > 0 ? (
                        <>
                            <GratipayIcon
                                className={`size-[0.8em] ${tierColor}`}
                            />
                            <span className={tierColor}>Tier {tier}</span>
                            {renewal && (
                                <span className="mt-1 w-full text-[11px] font-normal tracking-normal text-slate-300 sm:text-xs">
                                    Ends{" "}
                                    {new Date(renewal).toLocaleDateString(
                                        "en-US",
                                        {
                                            month: "short",
                                            day: "numeric",
                                            year: "numeric",
                                            timeZone: "UTC",
                                        }
                                    )}
                                </span>
                            )}
                        </>
                    ) : (
                        <span className="text-slate-300">Free</span>
                    )}
                </Tile>
            </dl>
        </div>
    );
}

export default UserStats;

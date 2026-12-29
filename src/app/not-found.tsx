import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex items-center flex-col min-h-[60vh] justify-center">
            <p className="text-6xl font-semibold text-white mb-3">404</p>
            <p className="text-tatsuGray-light mb-8">
                This user doesn&apos;t exist or hasn&apos;t used Tatsu yet.
            </p>
            <Link
                href="/"
                className="text-tatsuGreen hover:text-tatsuGreen-light transition-colors"
            >
                Back to Search
            </Link>
        </div>
    );
}

import { Head, Link, usePage } from '@inertiajs/react';
import {
    BarChart3,
    LayoutDashboard,
    Package,
    ShieldCheck,
    Warehouse,
} from 'lucide-react';
import { dashboard, login, register } from '@/routes';
import { cn } from '@/lib/utils';

function LogoMark({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={cn('shrink-0', className)}
            aria-hidden
        >
            <circle cx="16" cy="9" r="4" className="fill-current" />
            <circle cx="9" cy="23" r="4" className="fill-current" />
            <circle cx="23" cy="23" r="4" className="fill-current" />
            <path
                d="M14.5 12.5L11 18M17.5 12.5L21 18M12.5 22.5h7"
                className="stroke-zinc-400 dark:stroke-zinc-500"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
        </svg>
    );
}

const features = [
    {
        title: 'Products',
        desc: 'Name, quantity on hand, unit, and low-stock threshold.',
        icon: Package,
    },
    {
        title: 'Stock movements',
        desc: 'Stock in (receive) and stock out (sell) with history.',
        icon: Warehouse,
    },
    {
        title: 'Low stock',
        desc: 'Dashboard alerts when quantity hits your limit.',
        icon: ShieldCheck,
    },
    {
        title: 'Sales reports',
        desc: 'Revenue by product and by day from stock-out prices.',
        icon: BarChart3,
    },
] as const;

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Inventory" />
            <div className="bg-white text-zinc-950 flex min-h-screen flex-col dark:bg-zinc-950 dark:text-zinc-50">
                <header className="border-zinc-200/80 dark:border-zinc-800 border-b">
                    <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:h-16 sm:px-6">
                        <Link
                            href={auth.user ? dashboard().url : '/'}
                            className="flex items-center gap-2.5 font-semibold tracking-tight"
                        >
                            <span className="text-zinc-900 dark:text-white flex size-9 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
                                <LogoMark className="size-[1.35rem] text-zinc-900 dark:text-white" />
                            </span>
                            <span className="text-base sm:text-lg">Inventory</span>
                        </Link>
                        <nav className="flex items-center gap-1 text-sm sm:gap-2">
                        {auth.user ? (
                            <Link
                                    href={dashboard().url}
                                    className="bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 inline-flex items-center gap-2 rounded-lg px-4 py-2 font-medium transition-colors"
                                >
                                    <LayoutDashboard className="size-4" />
                                    <span className="hidden sm:inline">
                                        Open dashboard
                                    </span>
                                    <span className="sm:hidden">Dashboard</span>
                            </Link>
                        ) : (
                            <>
                                <Link
                                        href={login().url}
                                        className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white px-3 py-2 transition-colors"
                                >
                                    Log in
                                </Link>
                                {canRegister && (
                                    <Link
                                            href={register().url}
                                            className="bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 rounded-lg px-4 py-2 font-medium transition-colors"
                                    >
                                        Register
                                    </Link>
                                )}
                            </>
                        )}
                    </nav>
                    </div>
                </header>

                <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
                    <section className="max-w-2xl space-y-5 sm:space-y-6">
                        <h1 className="text-3xl leading-[1.15] font-semibold tracking-tight sm:text-4xl sm:leading-tight lg:text-[2.75rem] lg:leading-[1.1]">
                            Run your stock, sales, and alerts in one place.
                            </h1>
                        <p className="text-zinc-600 dark:text-zinc-400 max-w-xl text-base leading-relaxed sm:text-lg">
                            Track products by name, quantity, and unit. Record
                            stock in and stock out, get low-stock warnings, and
                            view sales reports from your movements.
                        </p>
                        {!auth.user && (
                            <div className="flex flex-wrap items-center gap-3 pt-1">
                                <Link
                                    href={login().url}
                                    className="bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 inline-flex min-h-11 items-center justify-center rounded-lg px-6 text-sm font-medium transition-colors"
                                >
                                    Sign in to continue
                                </Link>
                                {canRegister && (
                                    <Link
                                        href={register().url}
                                        className="border-zinc-300 text-zinc-900 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-50 dark:hover:bg-zinc-900 inline-flex min-h-11 items-center justify-center rounded-lg border bg-transparent px-6 text-sm font-medium transition-colors"
                                    >
                                        Create an account
                                    </Link>
                                )}
                        </div>
                        )}
                    </section>

                    <section className="mt-16 grid gap-4 sm:mt-20 sm:grid-cols-2 sm:gap-5 lg:mt-24 lg:grid-cols-4">
                        {features.map((item) => (
                            <article
                                key={item.title}
                                className="border-zinc-200 dark:border-zinc-800 group rounded-xl border bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-shadow hover:shadow-md dark:bg-zinc-900/50 sm:p-6"
                            >
                                <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white">
                                    <item.icon
                                        className="size-5"
                                        strokeWidth={1.75}
                                    />
                        </div>
                                <h2 className="text-base font-semibold tracking-tight">
                                    {item.title}
                                </h2>
                                <p className="text-zinc-600 dark:text-zinc-400 mt-2 text-sm leading-relaxed">
                                    {item.desc}
                                </p>
                            </article>
                        ))}
                    </section>
                    </main>

                <footer className="border-zinc-200/80 dark:border-zinc-800 mt-auto border-t py-6">
                    <p className="text-zinc-500 dark:text-zinc-500 text-center text-xs">
                        Inventory management · Stock in, stock out, and sales
                        insights
                    </p>
                </footer>
            </div>
        </>
    );
}

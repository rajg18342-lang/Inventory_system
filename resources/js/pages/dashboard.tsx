import { Head, Link } from '@inertiajs/react';
import {
    AlertTriangle,
    ArrowRight,
    BarChart3,
    Boxes,
    IndianRupee,
    TrendingUp,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { dashboard } from '@/routes';
import { sales } from '@/routes/reports';
import products from '@/routes/products';
import stock from '@/routes/stock';

type LowStockItem = {
    id: number;
    name: string;
    quantity: string;
    unit: string;
    low_stock_threshold: string;
};

type RecentSale = {
    id: number;
    quantity: string;
    unit_price: string | null;
    revenue: string | null;
    created_at: string | null;
    product_name: string;
    unit: string;
};

export default function DashboardPage({
    stats,
    low_stock_products,
    recent_sales,
}: {
    stats: {
        total_products: number;
        low_stock_count: number;
        today_sales_total: string;
        month_sales_total: string;
    };
    low_stock_products: LowStockItem[];
    recent_sales: RecentSale[];
}) {
    return (
        <>
            <Head title="Dashboard" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Inventory overview
                    </h1>
                    <p className="text-muted-foreground text-sm">
                        Stock levels, low-stock alerts, and recent sales at a
                        glance.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <Card className="border-border/80 shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Products
                            </CardTitle>
                            <Boxes className="text-muted-foreground size-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold tabular-nums">
                                {stats.total_products}
                            </div>
                            <Link
                                href={products.index.url()}
                                className="text-muted-foreground hover:text-foreground mt-1 inline-flex items-center gap-1 text-xs"
                            >
                                Manage catalog
                                <ArrowRight className="size-3" />
                            </Link>
                        </CardContent>
                    </Card>

                    <Card className="border-border/80 shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Low stock alerts
                            </CardTitle>
                            <AlertTriangle className="size-4 text-amber-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold tabular-nums">
                                {stats.low_stock_count}
                            </div>
                            <p className="text-muted-foreground mt-1 text-xs">
                                Items at or below threshold
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-border/80 shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Today&apos;s sales
                            </CardTitle>
                            <IndianRupee className="text-muted-foreground size-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold tabular-nums">
                                ₹{stats.today_sales_total}
                            </div>
                            <p className="text-muted-foreground mt-1 text-xs">
                                Revenue from stock-outs
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-border/80 shadow-sm">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                This month
                            </CardTitle>
                            <TrendingUp className="text-muted-foreground size-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold tabular-nums">
                                ₹{stats.month_sales_total}
                            </div>
                            <Link
                                href={sales.url()}
                                className="text-muted-foreground hover:text-foreground mt-1 inline-flex items-center gap-1 text-xs"
                            >
                                Sales report
                                <BarChart3 className="size-3" />
                            </Link>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <Card className="border-border/80 shadow-sm">
                        <CardHeader>
                            <CardTitle>Low stock</CardTitle>
                            <CardDescription>
                                Products that need restocking soon.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {low_stock_products.length === 0 ? (
                                <p className="text-muted-foreground text-sm">
                                    No alerts. Set a threshold on products to
                                    enable warnings.
                                </p>
                            ) : (
                                <ul className="space-y-2">
                                    {low_stock_products.map((p) => (
                                        <li
                                            key={p.id}
                                            className="flex items-center justify-between rounded-lg border border-border/60 px-3 py-2 text-sm"
                                        >
                                            <span className="font-medium">
                                                {p.name}
                                            </span>
                                            <span className="text-muted-foreground flex items-center gap-2">
                                                <Badge variant="outline">
                                                    {p.quantity} {p.unit}
                                                </Badge>
                                                <span className="text-xs">
                                                    ≤ {p.low_stock_threshold}
                                                </span>
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                            <Button variant="outline" size="sm" asChild>
                                <Link href={products.index.url()}>
                                    View all products
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>

                    <Card className="border-border/80 shadow-sm">
                        <CardHeader>
                            <CardTitle>Recent sales</CardTitle>
                            <CardDescription>
                                Latest stock-out movements with value.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {recent_sales.length === 0 ? (
                                <p className="text-muted-foreground text-sm">
                                    No sales yet. Record stock-out from Stock
                                    movements.
                                </p>
                            ) : (
                                <ul className="space-y-2">
                                    {recent_sales.map((s) => (
                                        <li
                                            key={s.id}
                                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/60 px-3 py-2 text-sm"
                                        >
                                            <span>
                                                <span className="font-medium">
                                                    {s.product_name}
                                                </span>
                                                <span className="text-muted-foreground">
                                                    {' '}
                                                    · {s.quantity} {s.unit}
                                                </span>
                                            </span>
                                            {s.revenue !== null && (
                                                <span className="font-medium tabular-nums">
                                                    ₹{s.revenue}
                                                </span>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            )}
                            <div className="flex flex-wrap gap-2">
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={stock.index.url()}>
                                        Stock in / out
                                    </Link>
                                </Button>
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={sales.url()}>
                                        Full report
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

DashboardPage.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard().url,
        },
    ],
};

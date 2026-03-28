import { Form, Head, Link } from '@inertiajs/react';
import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { dashboard } from '@/routes';
import { sales } from '@/routes/reports';

type ByProduct = {
    product_id: number;
    product_name: string;
    unit: string;
    units_sold: string;
    revenue: string;
};

type Daily = {
    day: string;
    revenue: string;
};

export default function SalesReportPage({
    filters,
    summary,
    by_product,
    daily,
}: {
    filters: { from: string; to: string };
    summary: { total_revenue: string; total_units_sold: string };
    by_product: ByProduct[];
    daily: Daily[];
}) {
    return (
        <>
            <Head title="Sales report" />
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 p-4 md:p-6">
                <Heading
                    title="Sales report"
                    description="Revenue from stock-out movements with unit prices, grouped by product and by day."
                />

                <Card className="border-border/80 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg">Date range</CardTitle>
                        <CardDescription>
                            Filter stock-out sales in this period (inclusive).
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form
                            {...sales.form.get()}
                            className="flex flex-col gap-4 sm:flex-row sm:items-end"
                        >
                            <div className="grid gap-2">
                                <Label htmlFor="from">From</Label>
                                <Input
                                    id="from"
                                    name="from"
                                    type="date"
                                    defaultValue={filters.from}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="to">To</Label>
                                <Input
                                    id="to"
                                    name="to"
                                    type="date"
                                    defaultValue={filters.to}
                                />
                            </div>
                            <Button type="submit">Apply</Button>
                        </Form>
                    </CardContent>
                </Card>

                <div className="grid gap-4 sm:grid-cols-2">
                    <Card className="border-border/80 shadow-sm">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">
                                Total revenue
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-semibold tabular-nums">
                                ₹{summary.total_revenue}
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="border-border/80 shadow-sm">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">
                                Units sold (stock out)
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-semibold tabular-nums">
                                {summary.total_units_sold}
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <Card className="border-border/80 shadow-sm">
                    <CardHeader>
                        <CardTitle>By product</CardTitle>
                        <CardDescription>
                            Revenue = quantity × unit price for each stock-out
                            line.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto rounded-lg border">
                            <table className="w-full min-w-[480px] text-sm">
                                <thead className="bg-muted/50">
                                    <tr className="text-left">
                                        <th className="px-4 py-3 font-medium">
                                            Product
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Units sold
                                        </th>
                                        <th className="px-4 py-3 text-right font-medium">
                                            Revenue
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {by_product.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={3}
                                                className="text-muted-foreground px-4 py-8 text-center"
                                            >
                                                No stock-out sales in this
                                                range.
                                            </td>
                                        </tr>
                                    ) : (
                                        by_product.map((row) => (
                                            <tr
                                                key={row.product_id}
                                                className="border-t"
                                            >
                                                <td className="px-4 py-3 font-medium">
                                                    {row.product_name}
                                                    <span className="text-muted-foreground font-normal">
                                                        {' '}
                                                        ({row.unit})
                                                    </span>
                                                </td>
                                                <td className="text-muted-foreground px-4 py-3 tabular-nums">
                                                    {row.units_sold}
                                                </td>
                                                <td className="px-4 py-3 text-right font-medium tabular-nums">
                                                    ₹{row.revenue}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-border/80 shadow-sm">
                    <CardHeader>
                        <CardTitle>Daily revenue</CardTitle>
                        <CardDescription>
                            Aggregated sales value per calendar day.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto rounded-lg border">
                            <table className="w-full min-w-[320px] text-sm">
                                <thead className="bg-muted/50">
                                    <tr className="text-left">
                                        <th className="px-4 py-3 font-medium">
                                            Day
                                        </th>
                                        <th className="px-4 py-3 text-right font-medium">
                                            Revenue
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {daily.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={2}
                                                className="text-muted-foreground px-4 py-8 text-center"
                                            >
                                                No data for this range.
                                            </td>
                                        </tr>
                                    ) : (
                                        daily.map((d) => (
                                            <tr key={d.day} className="border-t">
                                                <td className="text-muted-foreground px-4 py-3">
                                                    {d.day}
                                                </td>
                                                <td className="px-4 py-3 text-right tabular-nums">
                                                    ₹{d.revenue}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>

                <Button variant="outline" asChild>
                    <Link href={dashboard().url}>Back to dashboard</Link>
                </Button>
            </div>
        </>
    );
}

SalesReportPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard().url },
        { title: 'Sales report', href: sales.url() },
    ],
};

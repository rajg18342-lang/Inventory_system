import { Form, Head, Link } from '@inertiajs/react';
import { ArrowDownToLine, ArrowUpFromLine } from 'lucide-react';
import InventoryTransactionController from '@/actions/App/Http/Controllers/InventoryTransactionController';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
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
import { cn } from '@/lib/utils';
import { dashboard } from '@/routes';
import stock from '@/routes/stock';

type ProductOption = {
    id: number;
    name: string;
    quantity: string;
    unit: string;
};

type TxRow = {
    id: number;
    type: string;
    quantity: string;
    unit_price: string | null;
    line_total: string | null;
    notes: string | null;
    created_at: string | null;
    product: { id: number; name: string; unit: string };
};

type PaginatorLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type PaginatedTx = {
    data: TxRow[];
    links: PaginatorLink[];
    last_page: number;
};

export default function StockPage({
    transactions: txPage,
    products,
}: {
    transactions: PaginatedTx;
    products: ProductOption[];
}) {
    const rows = txPage.data ?? [];

    return (
        <>
            <Head title="Stock movements" />
            <div className="flex flex-1 flex-col gap-8 p-4 md:p-6">
                <Heading
                    title="Stock in & stock out"
                    description="Record goods received (stock in) and sales or issues (stock out). Stock-out requires a unit price for sales reporting."
                />

                <div className="grid gap-8 xl:grid-cols-2">
                    <Card className="border-border/80 h-fit shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <ArrowDownToLine className="size-5 text-emerald-600" />
                                Stock in
                                <span className="text-muted-foreground font-normal">
                                    /
                                </span>
                                <ArrowUpFromLine className="size-5 text-rose-600" />
                                Stock out
                            </CardTitle>
                            <CardDescription>
                                Quantities must be greater than zero. Stock
                                out cannot exceed available quantity.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Form
                                {...InventoryTransactionController.store.form()}
                                className="space-y-4"
                                options={{ preserveScroll: true }}
                            >
                                {({ processing, errors }) => (
                                    <>
                                        <div className="grid gap-2">
                                            <Label htmlFor="product_id">
                                                Product
                                            </Label>
                                            <select
                                                id="product_id"
                                                name="product_id"
                                                required
                                                defaultValue=""
                                                className={cn(
                                                    'border-input text-foreground flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-xs outline-none',
                                                    'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                                                )}
                                            >
                                                <option value="" disabled>
                                                    Choose product
                                                </option>
                                                {products.map((p) => (
                                                    <option
                                                        key={p.id}
                                                        value={p.id}
                                                    >
                                                        {p.name} ({p.quantity}{' '}
                                                        {p.unit} on hand)
                                                    </option>
                                                ))}
                                            </select>
                                            <InputError
                                                message={errors.product_id}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="type">Type</Label>
                                            <select
                                                id="type"
                                                name="type"
                                                required
                                                defaultValue=""
                                                className={cn(
                                                    'border-input text-foreground flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-xs outline-none',
                                                    'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                                                )}
                                            >
                                                <option value="" disabled>
                                                    Movement type
                                                </option>
                                                <option value="in">
                                                    Stock in (receive)
                                                </option>
                                                <option value="out">
                                                    Stock out (sell / use)
                                                </option>
                                            </select>
                                            <InputError message={errors.type} />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="quantity">
                                                Quantity
                                            </Label>
                                            <Input
                                                id="quantity"
                                                name="quantity"
                                                type="number"
                                                min={0.001}
                                                step="0.001"
                                                required
                                            />
                                            <InputError
                                                message={errors.quantity}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="unit_price">
                                                Unit price (stock out only)
                                            </Label>
                                            <Input
                                                id="unit_price"
                                                name="unit_price"
                                                type="number"
                                                min={0}
                                                step="0.01"
                                                placeholder="Required for stock out"
                                            />
                                            <p className="text-muted-foreground text-xs">
                                                Used to calculate sales revenue.
                                                Optional for stock in (e.g. cost).
                                            </p>
                                            <InputError
                                                message={errors.unit_price}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="notes">Notes</Label>
                                            <Input
                                                id="notes"
                                                name="notes"
                                                placeholder="Invoice #, customer…"
                                            />
                                            <InputError message={errors.notes} />
                                        </div>
                                        <Button
                                            type="submit"
                                            disabled={
                                                processing ||
                                                products.length === 0
                                            }
                                            className="w-full sm:w-auto"
                                        >
                                            Record movement
                                        </Button>
                                        {products.length === 0 && (
                                            <p className="text-muted-foreground text-sm">
                                                Add a product first, then record
                                                stock here.
                                            </p>
                                        )}
                                    </>
                                )}
                            </Form>
                        </CardContent>
                    </Card>

                    <Card className="border-border/80 shadow-sm">
                        <CardHeader>
                            <CardTitle>Movement history</CardTitle>
                            <CardDescription>
                                Latest stock changes across all products.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="overflow-x-auto rounded-lg border">
                                <table className="w-full min-w-[560px] text-sm">
                                    <thead className="bg-muted/50">
                                        <tr className="text-left">
                                            <th className="px-3 py-2 font-medium">
                                                When
                                            </th>
                                            <th className="px-3 py-2 font-medium">
                                                Product
                                            </th>
                                            <th className="px-3 py-2 font-medium">
                                                Type
                                            </th>
                                            <th className="px-3 py-2 font-medium">
                                                Qty
                                            </th>
                                            <th className="px-3 py-2 text-right font-medium">
                                                Value
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {rows.length === 0 ? (
                                            <tr>
                                                <td
                                                    colSpan={5}
                                                    className="text-muted-foreground px-3 py-8 text-center"
                                                >
                                                    No movements yet.
                                                </td>
                                            </tr>
                                        ) : (
                                            rows.map((t) => (
                                                <tr key={t.id} className="border-t">
                                                    <td className="text-muted-foreground px-3 py-2 whitespace-nowrap">
                                                        {t.created_at
                                                            ? new Date(
                                                                  t.created_at,
                                                              ).toLocaleString()
                                                            : '—'}
                                                    </td>
                                                    <td className="px-3 py-2">
                                                        {t.product.name}
                                                    </td>
                                                    <td className="px-3 py-2">
                                                        {t.type === 'in' ? (
                                                            <Badge className="bg-emerald-500/15 text-emerald-900 dark:text-emerald-100">
                                                                In
                                                            </Badge>
                                                        ) : (
                                                            <Badge className="bg-rose-500/15 text-rose-900 dark:text-rose-100">
                                                                Out
                                                            </Badge>
                                                        )}
                                                    </td>
                                                    <td className="text-muted-foreground px-3 py-2 tabular-nums">
                                                        {t.quantity}{' '}
                                                        {t.product.unit}
                                                    </td>
                                                    <td className="px-3 py-2 text-right tabular-nums">
                                                        {t.line_total !== null
                                                            ? `₹${t.line_total}`
                                                            : '—'}
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {txPage.last_page > 1 && (
                                <nav className="flex flex-wrap justify-center gap-1">
                                    {txPage.links.map((link, i) => (
                                        <Button
                                            key={i}
                                            variant={
                                                link.active ? 'default' : 'outline'
                                            }
                                            size="sm"
                                            disabled={!link.url}
                                            asChild={!!link.url}
                                        >
                                            {link.url ? (
                                                <Link
                                                    href={link.url}
                                                    preserveState
                                                    preserveScroll
                                                    dangerouslySetInnerHTML={{
                                                        __html: link.label,
                                                    }}
                                                />
                                            ) : (
                                                <span
                                                    dangerouslySetInnerHTML={{
                                                        __html: link.label,
                                                    }}
                                                />
                                            )}
                                        </Button>
                                    ))}
                                </nav>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

StockPage.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard().url },
        { title: 'Stock', href: stock.index.url() },
    ],
};

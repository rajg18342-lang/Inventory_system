import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import ProductController from '@/actions/App/Http/Controllers/ProductController';
import { dashboard } from '@/routes';
import products from '@/routes/products';

type ProductRow = {
    id: number;
    name: string;
    quantity: string;
    unit: string;
    low_stock_threshold: string | null;
    is_low_stock: boolean;
};

type PaginatorLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type PaginatedProducts = {
    data: ProductRow[];
    links: PaginatorLink[];
    current_page: number;
    last_page: number;
};

export default function ProductsIndex({
    products: productPage,
}: {
    products: PaginatedProducts;
}) {
    const rows = productPage.data ?? [];

    function deleteProduct(id: number) {
        if (
            !confirm(
                'Delete this product? Only allowed if there are no stock movements.',
            )
        ) {
            return;
        }
        router.delete(ProductController.destroy.url({ product: id }));
    }

    return (
        <>
            <Head title="Products" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Products
                        </h1>
                        <p className="text-muted-foreground text-sm">
                            Name, quantity on hand, unit, and low-stock
                            threshold.
                        </p>
                    </div>
                    <Button asChild>
                        <Link href={products.create.url()}>
                            <Plus className="size-4" />
                            Add product
                        </Link>
                    </Button>
                </div>

                <Card className="border-border/80 shadow-sm">
                    <CardHeader>
                        <CardTitle>Catalog</CardTitle>
                        <CardDescription>
                            Current stock reflects all stock-in and stock-out
                            movements.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="overflow-x-auto rounded-lg border">
                            <table className="w-full min-w-[640px] text-sm">
                                <thead className="bg-muted/50">
                                    <tr className="text-left">
                                        <th className="px-4 py-3 font-medium">
                                            Name
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Quantity
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Unit
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Status
                                        </th>
                                        <th className="px-4 py-3 text-right font-medium">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {rows.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={5}
                                                className="text-muted-foreground px-4 py-8 text-center"
                                            >
                                                No products yet. Create your
                                                first item.
                                            </td>
                                        </tr>
                                    ) : (
                                        rows.map((p) => (
                                            <tr
                                                key={p.id}
                                                className="border-t"
                                            >
                                                <td className="px-4 py-3 font-medium">
                                                    {p.name}
                                                </td>
                                                <td className="text-muted-foreground px-4 py-3 tabular-nums">
                                                    {p.quantity}
                                                </td>
                                                <td className="text-muted-foreground px-4 py-3">
                                                    {p.unit}
                                                </td>
                                                <td className="px-4 py-3">
                                                    {p.is_low_stock ? (
                                                        <Badge className="bg-amber-500/15 text-amber-900 dark:text-amber-100">
                                                            Low stock
                                                        </Badge>
                                                    ) : (
                                                        <Badge variant="secondary">
                                                            OK
                                                        </Badge>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="flex justify-end gap-1">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            asChild
                                                        >
                                                            <Link
                                                                href={products.edit.url(
                                                                    {
                                                                        product:
                                                                            p.id,
                                                                    },
                                                                )}
                                                            >
                                                                <Pencil className="size-4" />
                                                            </Link>
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            type="button"
                                                            onClick={() =>
                                                                deleteProduct(
                                                                    p.id,
                                                                )
                                                            }
                                                            className="text-destructive hover:text-destructive"
                                                        >
                                                            <Trash2 className="size-4" />
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {productPage.last_page > 1 && (
                            <nav className="flex flex-wrap justify-center gap-1">
                                {productPage.links.map((link, i) => (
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
        </>
    );
}

ProductsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard().url },
        { title: 'Products', href: products.index.url() },
    ],
};

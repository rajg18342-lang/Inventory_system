import { Form, Head, Link } from '@inertiajs/react';
import ProductController from '@/actions/App/Http/Controllers/ProductController';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { dashboard } from '@/routes';
import products from '@/routes/products';

export default function ProductsEdit({
    product,
}: {
    product: {
        id: number;
        name: string;
        quantity: string;
        unit: string;
        low_stock_threshold: string | null;
        is_low_stock: boolean;
    };
}) {
    return (
        <>
            <Head title={`Edit · ${product.name}`} />
            <div className="mx-auto flex w-full max-w-lg flex-col gap-8 p-4 md:p-6">
                <Heading
                    title="Edit product"
                    description="Update catalog details. Change stock via Stock movements."
                />

                <div className="bg-muted/40 flex items-center justify-between rounded-lg border px-4 py-3 text-sm">
                    <span className="text-muted-foreground">
                        On hand quantity
                    </span>
                    <span className="flex items-center gap-2 font-medium tabular-nums">
                        {product.quantity} {product.unit}
                        {product.is_low_stock && (
                            <Badge className="bg-amber-500/15 text-amber-900 dark:text-amber-100">
                                Low stock
                            </Badge>
                        )}
                    </span>
                </div>

                <Form
                    {...ProductController.update.form.patch({
                        product: product.id,
                    })}
                    className="space-y-6"
                    options={{ preserveScroll: true }}
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="name">Name</Label>
                                <Input
                                    id="name"
                                    name="name"
                                    required
                                    defaultValue={product.name}
                                />
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="unit">Unit</Label>
                                <Input
                                    id="unit"
                                    name="unit"
                                    required
                                    defaultValue={product.unit}
                                />
                                <InputError message={errors.unit} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="low_stock_threshold">
                                    Low stock alert at (optional)
                                </Label>
                                <Input
                                    id="low_stock_threshold"
                                    name="low_stock_threshold"
                                    type="number"
                                    min={0}
                                    step="0.001"
                                    defaultValue={
                                        product.low_stock_threshold ?? ''
                                    }
                                    placeholder="Empty = no alert"
                                />
                                <InputError
                                    message={errors.low_stock_threshold}
                                />
                            </div>

                            <div className="flex gap-3">
                                <Button type="submit" disabled={processing}>
                                    Save changes
                                </Button>
                                <Button variant="outline" type="button" asChild>
                                    <Link href={products.index.url()}>
                                        Back
                                    </Link>
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>
        </>
    );
}

ProductsEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard().url },
        { title: 'Products', href: products.index.url() },
        { title: 'Edit', href: products.index.url() },
    ],
};

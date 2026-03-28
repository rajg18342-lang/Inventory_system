import { Form, Head, Link } from '@inertiajs/react';
import ProductController from '@/actions/App/Http/Controllers/ProductController';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { dashboard } from '@/routes';
import products from '@/routes/products';

export default function ProductsCreate() {
    return (
        <>
            <Head title="New product" />
            <div className="mx-auto flex w-full max-w-lg flex-col gap-8 p-4 md:p-6">
                <Heading
                    title="New product"
                    description="Add an item with unit of measure and optional opening quantity."
                />

                <Form
                    {...ProductController.store.form()}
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
                                    placeholder="e.g. Basmati rice"
                                />
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="unit">Unit</Label>
                                <Input
                                    id="unit"
                                    name="unit"
                                    required
                                    placeholder="kg, pcs, box…"
                                />
                                <InputError message={errors.unit} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="initial_quantity">
                                    Initial quantity (optional)
                                </Label>
                                <Input
                                    id="initial_quantity"
                                    name="initial_quantity"
                                    type="number"
                                    min={0}
                                    step="0.001"
                                    placeholder="0"
                                />
                                <InputError
                                    message={errors.initial_quantity}
                                />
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
                                    placeholder="Alert when quantity ≤ this"
                                />
                                <p className="text-muted-foreground text-xs">
                                    Leave empty to disable low-stock warnings
                                    for this product.
                                </p>
                                <InputError
                                    message={errors.low_stock_threshold}
                                />
                            </div>

                            <div className="flex gap-3">
                                <Button type="submit" disabled={processing}>
                                    Save product
                                </Button>
                                <Button variant="outline" type="button" asChild>
                                    <Link href={products.index.url()}>
                                        Cancel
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

ProductsCreate.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard().url },
        { title: 'Products', href: products.index.url() },
        { title: 'New', href: products.create.url() },
    ],
};

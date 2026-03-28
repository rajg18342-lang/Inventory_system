import { usePage } from '@inertiajs/react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function FlashBanner() {
    const { flash } = usePage().props;

    if (flash?.success) {
        return (
            <Alert className="border-emerald-500/40 bg-emerald-500/10 text-emerald-950 dark:text-emerald-50">
                <CheckCircle2 className="text-emerald-600 dark:text-emerald-400" />
                <AlertTitle>Success</AlertTitle>
                <AlertDescription>{flash.success}</AlertDescription>
            </Alert>
        );
    }

    if (flash?.error) {
        return (
            <Alert variant="destructive">
                <AlertCircle />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{flash.error}</AlertDescription>
            </Alert>
        );
    }

    return null;
}

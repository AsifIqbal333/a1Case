import { cn } from '@/lib/utils';
import { DesignFeature } from '@/types/database';
import { Check, X } from 'lucide-react';

export default function FeatureBoolean({ feature }: { feature: DesignFeature }) {
    return (
        <div className="feature flex items-center justify-between rounded bg-white px-2 py-1 text-sm text-gray-800">
            <span className="text-[15px]">{feature.name}</span>
            <span
                className={cn(
                    'feature-icon ml-2 flex h-5 w-5 items-center justify-center rounded border-2',
                    feature.booleanValue ? 'border-green-600 text-green-600' : 'border-red-600 text-red-600',
                )}
            >
                {feature.booleanValue ? <Check size={16} /> : <X size={16} />}
            </span>
        </div>
    );
}

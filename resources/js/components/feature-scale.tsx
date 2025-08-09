import { DesignFeature } from '@/types/database';
import BarScale from './bar-scale';

export default function FeatureScale({ feature }: { feature: DesignFeature }) {
    return (
        <div className="my-1 grid grid-cols-3 items-center text-sm">
            <span className="font-roboto text-right text-base text-gray-500">{feature.leftLabel}</span>
            <div className="flex flex-col items-center">
                <span className="font-poppins text-sm font-medium text-black">{feature.name}</span>
                <BarScale activeIndex={feature.value as number} />
            </div>
            <span className="font-roboto text-left text-base text-gray-700">{feature.rightLabel}</span>
        </div>
    );
}

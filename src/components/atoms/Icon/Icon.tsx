import { cn } from '@/lib/utils/cn'
import * as HeroIcons from '@heroicons/react/24/outline'

const Icon = ({ icon }: { icon: keyof typeof HeroIcons }) => {
    const HeroIcon = HeroIcons[icon]
    return <HeroIcon className={cn(['h-6 text-inherit', icon])} />
}

export default Icon

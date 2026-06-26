import type { ISubscription } from '~/entities/subscription';
import type { ICardProps } from '~/shared/ui/';

interface SubscriptionCardProps extends ICardProps {
  subscription: ISubscription;
}

export type { SubscriptionCardProps };

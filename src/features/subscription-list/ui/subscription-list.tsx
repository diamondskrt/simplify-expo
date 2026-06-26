import type { ISubscription } from '~/entities/subscription';
import { Button, ButtonText, FlatList, VStack } from '~/shared/ui';

import { useSubscriptionList } from '../hooks';

import { SubscriptionCard } from './subscription-card';

export function SubscriptionList() {
  const { subscriptionList, hasNextPage, loadMore } = useSubscriptionList();

  return (
    <VStack space="md" className="px-4 py-10">
      <FlatList<ISubscription>
        data={subscriptionList}
        renderItemWithOptions={({ item }, options) => (
          <SubscriptionCard subscription={item} {...options} />
        )}
        options={{ space: 'md' }}
        keyExtractor={(item) => item.id}
      />

      <Button isDisabled={!hasNextPage} onPress={() => loadMore()}>
        <ButtonText>Load more</ButtonText>
      </Button>
    </VStack>
  );
}

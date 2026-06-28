import type { ISubscription } from '~/entities/subscription';
import { Button, ButtonText, FlatList, Text, View, VStack } from '~/shared/ui';

import { useSubscriptionList } from '../hooks';

import { SubscriptionCard } from './subscription-card';

export function SubscriptionList() {
  const { subscriptionList, hasNextPage, loadMore, isPending } =
    useSubscriptionList();

  if (isPending) {
    return (
      <VStack space="md" className="px-4 py-10">
        <Text>Loading...</Text>
      </VStack>
    );
  }

  return subscriptionList.length > 0 ? (
    <VStack space="md" className="px-4 py-10">
      <FlatList<ISubscription>
        data={subscriptionList}
        renderItemWithOptions={({ item }, options) => (
          <SubscriptionCard subscription={item} {...options} />
        )}
        options={{ space: 'md' }}
        keyExtractor={(item) => item.id}
      />

      {hasNextPage && (
        <Button onPress={() => loadMore()}>
          <ButtonText>Load more</ButtonText>
        </Button>
      )}
    </VStack>
  ) : (
    <View className="flex-1 items-center justify-center">
      <Text>No data</Text>
    </View>
  );
}

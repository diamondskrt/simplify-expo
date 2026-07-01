import { SlidersHorizontal } from 'lucide-react-native';
import { useState } from 'react';

import type { ISubscription } from '~/entities/subscription';
import {
  Button,
  ButtonIcon,
  ErrorMessage,
  FlatList,
  HStack,
  LoadingMessage,
  NoDataMessage,
  QueryFilter,
  View,
  VStack,
} from '~/shared/ui';

import { useSubscriptionList } from '../hooks';

import { FiltersDrawer } from './filters-drawer';
import { SubscriptionCard } from './subscription-card';

export function SubscriptionList() {
  const [isFiltersDrawerOpen, setIsFiltersDrawerOpen] = useState(false);

  const { subscriptionList, loadMore, isPending, error } =
    useSubscriptionList();

  return (
    <VStack space="md" className="flex-1 px-4 py-10">
      <HStack space="md" className="items-center">
        <QueryFilter
          queryKey="search"
          type="textField"
          filterProps={{
            placeholder: 'Title',
            isClearable: true,
            inputProps: {
              className: 'flex-1',
            },
          }}
        />
        <Button action="secondary" onPress={() => setIsFiltersDrawerOpen(true)}>
          <ButtonIcon as={SlidersHorizontal} />
        </Button>
        <FiltersDrawer
          isOpen={isFiltersDrawerOpen}
          setIsOpen={setIsFiltersDrawerOpen}
          dataCount={subscriptionList.length}
        />
      </HStack>

      {error ? (
        <ErrorMessage error={error} />
      ) : !subscriptionList.length ? (
        <NoDataMessage />
      ) : (
        <View className="flex-1">
          <FlatList<ISubscription>
            data={subscriptionList}
            renderItemWithOptions={({ item }, options) => (
              <SubscriptionCard subscription={item} {...options} />
            )}
            options={{ space: 'md' }}
            keyExtractor={(item) => item.id}
            onEndReached={() => loadMore()}
            onEndReachedThreshold={0.3}
          />
          {isPending && <LoadingMessage />}
        </View>
      )}
    </VStack>
  );
}

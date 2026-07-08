import { SlidersHorizontal } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import type { ListRenderItem } from 'react-native';
import { FlatList } from 'react-native';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';

import { type ISubscription } from '~/entities/subscription';
import {
  Button,
  ButtonIcon,
  ErrorMessage,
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

  const renderItem = useCallback<ListRenderItem<ISubscription>>(
    ({ item }) => <SubscriptionCard subscription={item} showActions />,
    []
  );

  return (
    <KeyboardAvoidingView className="flex-1">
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
          <Button
            action="secondary"
            onPress={() => setIsFiltersDrawerOpen(true)}
          >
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
        ) : (
          <View className="flex-1">
            {!isPending && !subscriptionList.length ? (
              <NoDataMessage />
            ) : (
              <FlatList<ISubscription>
                data={subscriptionList}
                contentContainerStyle={{ gap: 20 }}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                ListFooterComponent={isPending ? <LoadingMessage /> : null}
                onEndReachedThreshold={0.3}
                onEndReached={() => loadMore()}
              />
            )}
          </View>
        )}
      </VStack>
    </KeyboardAvoidingView>
  );
}

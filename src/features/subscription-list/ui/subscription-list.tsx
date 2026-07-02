import { SlidersHorizontal } from 'lucide-react-native';
import { useState } from 'react';
import { ScrollView } from 'react-native-gesture-handler';
import {
  ScrollViewPortAwareView,
  ScrollViewPortTracker,
} from 'rn-scroll-viewport-tracker';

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
    <ScrollViewPortTracker>
      <ScrollView scrollEventThrottle={16}>
        <VStack space="md" className="px-4 py-10">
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
          ) : !subscriptionList.length ? (
            <NoDataMessage />
          ) : (
            <View className="flex-1">
              <FlatList<ISubscription>
                data={subscriptionList}
                renderItemWithOptions={({ item, index }, options) => {
                  if (index === subscriptionList.length - 1)
                    return (
                      <ScrollViewPortAwareView
                        name="lastItem"
                        onEnterViewport={() => loadMore()}
                      >
                        <SubscriptionCard
                          subscription={item}
                          {...options}
                          showActions
                        />
                      </ScrollViewPortAwareView>
                    );
                  return (
                    <SubscriptionCard
                      subscription={item}
                      {...options}
                      showActions
                    />
                  );
                }}
                options={{ space: 'md' }}
                keyExtractor={(item) => item.id}
              />
              {isPending && <LoadingMessage />}
            </View>
          )}
        </VStack>
      </ScrollView>
    </ScrollViewPortTracker>
  );
}

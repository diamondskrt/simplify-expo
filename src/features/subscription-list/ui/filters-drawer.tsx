import { ChevronDownIcon } from 'lucide-react-native';

import {
  Button,
  ButtonText,
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerPortal,
  Heading,
  HStack,
  Pressable,
  QueryFilter,
  SafeAreaView,
  useQueryFilters,
  VStack,
} from '~/shared/ui';

import { filters } from '../config';

export function FiltersDrawer({
  isOpen,
  setIsOpen,
  dataCount,
}: {
  isOpen: boolean;
  setIsOpen: (show: boolean) => void;
  dataCount: number;
}) {
  const { resetAllFilters } = useQueryFilters();

  return (
    <Drawer
      open={isOpen}
      onOpenChange={(value) => {
        setIsOpen(value);
      }}
    >
      <DrawerPortal>
        <DrawerBackdrop>
          <SafeAreaView>
            <DrawerContent size="full" anchor="bottom">
              <DrawerHeader>
                <HStack space="md" className="items-center justify-between">
                  <Pressable onPress={() => setIsOpen(false)}>
                    <DrawerCloseButton size="xl" as={ChevronDownIcon} />
                  </Pressable>
                  <Heading size="md" className="flex text-center">
                    Filters
                  </Heading>
                  <Pressable onPress={() => resetAllFilters()}>
                    <Heading size="md">Reset</Heading>
                  </Pressable>
                </HStack>
              </DrawerHeader>
              <DrawerBody>
                <VStack space="md">
                  {filters.map(({ queryKey, type, filterProps }) => (
                    <QueryFilter
                      key={queryKey}
                      queryKey={queryKey}
                      type={type}
                      filterProps={filterProps}
                    />
                  ))}
                </VStack>
              </DrawerBody>
              <DrawerFooter className="justify-center">
                <Button onPress={() => setIsOpen(false)}>
                  <ButtonText>Show {dataCount} subscriptions</ButtonText>
                </Button>
              </DrawerFooter>
            </DrawerContent>
          </SafeAreaView>
        </DrawerBackdrop>
      </DrawerPortal>
    </Drawer>
  );
}

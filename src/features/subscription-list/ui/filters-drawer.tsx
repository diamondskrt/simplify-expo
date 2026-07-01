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
  Heading,
  HStack,
  Icon,
  Pressable,
  QueryFilter,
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
      isOpen={isOpen}
      size="full"
      anchor="bottom"
      onClose={() => {
        setIsOpen(false);
      }}
    >
      <DrawerBackdrop />
      <DrawerContent>
        <DrawerHeader>
          <HStack space="md" className="items-center justify-between">
            <DrawerCloseButton>
              <Icon as={ChevronDownIcon} size="xl" />
            </DrawerCloseButton>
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
    </Drawer>
  );
}

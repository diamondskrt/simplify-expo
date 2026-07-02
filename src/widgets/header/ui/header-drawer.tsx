import { cn } from '@gluestack-ui/utils/nativewind-utils';
import { ChevronLeftIcon, LogOutIcon } from 'lucide-react-native';
import { FlatList } from 'react-native';

import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  Heading,
  HStack,
  Icon,
  Pressable,
  Text,
  ThemeSwitcher,
  View,
  VStack,
} from '~/shared/ui';

import { menuItems } from '../config';
import { useHeaderDrawer } from '../hooks';
import type { IHeaderDrawerProps, IMenuItem } from '../model';

export function HeaderDrawer({ isOpen, setIsOpen }: IHeaderDrawerProps) {
  const { onRouter, handleSignout } = useHeaderDrawer({ isOpen, setIsOpen });

  return (
    <Drawer
      isOpen={isOpen}
      size="full"
      onClose={() => {
        setIsOpen(false);
      }}
    >
      <DrawerBackdrop />
      <DrawerContent>
        <DrawerHeader>
          <HStack space="md" className="items-center justify-between">
            <DrawerCloseButton>
              <Icon as={ChevronLeftIcon} size="xl" />
            </DrawerCloseButton>
            <Heading size="md">Settings</Heading>
          </HStack>
        </DrawerHeader>
        <DrawerBody
          className="flex-1 justify-center"
          contentContainerClassName="flex-1 justify-center"
        >
          <VStack space="md">
            <FlatList<IMenuItem>
              data={menuItems}
              renderItem={({ item, index }) => (
                <Pressable
                  onPress={() => onRouter(item.href)}
                  className={cn(index && 'mt-4')}
                >
                  <HStack space="md" className="items-center">
                    <Icon as={item.icon} />
                    <Text className="font-medium">{item.label}</Text>
                  </HStack>
                </Pressable>
              )}
              keyExtractor={(item) => item.name}
            />
            <Pressable onPress={handleSignout}>
              <HStack space="md" className="items-center">
                <Icon as={LogOutIcon} />
                <Text className="font-medium">Logout</Text>
              </HStack>
            </Pressable>
          </VStack>
          <View className="absolute bottom-0 left-0 flex w-full items-center justify-center">
            <ThemeSwitcher />
          </View>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
}

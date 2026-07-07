import { ChevronLeftIcon, LogOutIcon } from 'lucide-react-native';

import {
  Drawer,
  DrawerBackdrop,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerPortal,
  Heading,
  HStack,
  Icon,
  Pressable,
  SafeAreaView,
  Text,
  VStack,
} from '~/shared/ui';

import { menuItems } from '../config';
import { useHeaderDrawer } from '../hooks';
import type { IHeaderDrawerProps } from '../model';

export function HeaderDrawer({ isOpen, setIsOpen }: IHeaderDrawerProps) {
  const { onRouter, handleSignout } = useHeaderDrawer({ isOpen, setIsOpen });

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
            <DrawerContent size="full">
              <DrawerHeader>
                <HStack space="md" className="items-center justify-between">
                  <Pressable onPress={() => setIsOpen(false)}>
                    <DrawerCloseButton as={ChevronLeftIcon} size="xl" />
                  </Pressable>
                  <Heading size="md">Settings</Heading>
                </HStack>
              </DrawerHeader>
              <DrawerBody
                contentContainerStyle={{ flex: 1, justifyContent: 'center' }}
              >
                <VStack space="xl">
                  {menuItems.map((item) => (
                    <Pressable
                      key={item.name}
                      onPress={() => onRouter(item.href)}
                      className="p-2"
                    >
                      <HStack space="md" className="items-center">
                        <Icon as={item.icon} />
                        <Text className="font-medium">{item.label}</Text>
                      </HStack>
                    </Pressable>
                  ))}
                  <Pressable onPress={handleSignout} className="p-2">
                    <HStack space="md" className="items-center">
                      <Icon as={LogOutIcon} />
                      <Text className="font-medium">Logout</Text>
                    </HStack>
                  </Pressable>
                </VStack>
              </DrawerBody>
            </DrawerContent>
          </SafeAreaView>
        </DrawerBackdrop>
      </DrawerPortal>
    </Drawer>
  );
}

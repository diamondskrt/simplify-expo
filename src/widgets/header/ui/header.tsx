import { Link } from 'expo-router';
import { MenuIcon, PlusIcon } from 'lucide-react-native';
import { useState } from 'react';

import { HStack, Icon, Pressable, Text, View } from '~/shared/ui';

import { HeaderDrawer } from './header-drawer';

export function Header() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <View className="flex h-16 justify-center">
      <HStack space="md" className="items-center justify-between">
        <Link href="/subscription/create" className="p-4">
          <Icon as={PlusIcon} />
        </Link>
        <Text size="xl">Simplify</Text>
        <Pressable onPress={() => setIsDrawerOpen(true)} className="p-4">
          <Icon as={MenuIcon} />
        </Pressable>

        <HeaderDrawer isOpen={isDrawerOpen} setIsOpen={setIsDrawerOpen} />
      </HStack>
    </View>
  );
}

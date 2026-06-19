import { Link } from 'expo-router';
import { MenuIcon, PlusIcon } from 'lucide-react-native';
import { useState } from 'react';

import { HStack, Icon, PressableIcon, Text, View } from '~/shared/ui';

import { HeaderDrawer } from './header-drawer';

export function Header() {
  const [showDrawer, setShowDrawer] = useState(false);

  return (
    <View className="flex h-16 justify-center px-4">
      <HStack space="md" className="items-center justify-between">
        <Link href="/(tabs)/subscription/create">
          <Icon as={PlusIcon} />
        </Link>
        <Text size="xl">Simplify</Text>
        <PressableIcon
          iconProps={{ as: MenuIcon }}
          pressableProps={{ onPress: () => setShowDrawer(true) }}
        />
        <HeaderDrawer showDrawer={showDrawer} setShowDrawer={setShowDrawer} />
      </HStack>
    </View>
  );
}

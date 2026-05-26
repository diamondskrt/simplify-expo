import { Tabs as ExpoTabs, TabList, TabSlot, TabTrigger } from 'expo-router/ui';

import { Avatar, AvatarFallbackText, AvatarImage, Icon, View } from '~/shared/ui';

import { tabs } from '../config';

export function Tabs() {
  return (
    <ExpoTabs options={{ initialRouteName: 'home' }}>
      <TabSlot />
      <TabList>
        {tabs.map(({ name, href, icon }) => (
          <TabTrigger key={name} name={name} href={href}>
            <View className="p-4">
              <Icon as={icon} size="xl" />
            </View>
          </TabTrigger>
        ))}
        <TabTrigger name="profile" href="/profile">
          <View className="p-4">
            <Avatar size="xs">
              <AvatarFallbackText>SS</AvatarFallbackText>
              <AvatarImage source={require('~/assets/images/d3vhz.png')} />
            </Avatar>
          </View>
        </TabTrigger>
      </TabList>
    </ExpoTabs>
  );
}

import { Tabs as ExpoTabs, TabList, TabSlot, TabTrigger } from 'expo-router/ui';

import { ProfileAvatar } from '~/entities/profile';
import { Icon, View } from '~/shared/ui';

import { tabs } from '../config';

export function Tabs() {
  return (
    <ExpoTabs options={{ initialRouteName: 'tabs-home' }}>
      <TabSlot />
      <TabList>
        {tabs.map(({ name, href, icon }) => (
          <TabTrigger key={name} name={name} href={href}>
            <View className="p-4">
              {name === 'tabs-profile' ? (
                <ProfileAvatar />
              ) : (
                <Icon as={icon} size="xl" />
              )}
            </View>
          </TabTrigger>
        ))}
      </TabList>
    </ExpoTabs>
  );
}

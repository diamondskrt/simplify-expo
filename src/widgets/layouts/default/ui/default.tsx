import { Tabs as ExpoTabs, TabList, TabSlot, TabTrigger } from 'expo-router/ui';

import { ProfileAvatar, useProfile } from '~/entities/profile';
import { Icon, ScrollView, View } from '~/shared/ui';
import { Header } from '~/widgets/header';

import { tabs } from '../config';

export function DefaultLayout() {
  const { profile } = useProfile();

  return (
    <View className="h-screen">
      <ExpoTabs className="flex-1">
        <Header />
        <ScrollView
          contentContainerStyle={{ flex: 1 }}
          className="flex-1"
          keyboardShouldPersistTaps="handled"
        >
          <TabSlot style={{ flex: 1 }} />
        </ScrollView>
        <TabList>
          {tabs.map(({ name, href, icon, hide }) => (
            <TabTrigger
              key={name}
              name={name}
              href={href}
              style={{ display: hide ? 'none' : 'flex' }}
            >
              <View className="p-4">
                {name === 'tabs-profile' ? (
                  <ProfileAvatar avatarUrl={profile?.avatarUrl} />
                ) : (
                  <Icon as={icon} size="xl" />
                )}
              </View>
            </TabTrigger>
          ))}
        </TabList>
      </ExpoTabs>
    </View>
  );
}

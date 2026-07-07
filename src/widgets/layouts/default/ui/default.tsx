import { Tabs as ExpoTabs, TabList, TabSlot, TabTrigger } from 'expo-router/ui';

import { ProfileAvatar, useProfile } from '~/entities/profile';
import { Icon, SafeAreaView, View } from '~/shared/ui';
import { Header } from '~/widgets/header';

import { tabs } from '../config';

export function DefaultLayout() {
  const { profile } = useProfile();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ExpoTabs>
        <Header />
        <TabSlot style={{ flex: 1 }} />
        <TabList style={{ paddingLeft: 4, paddingRight: 4 }}>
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
    </SafeAreaView>
  );
}

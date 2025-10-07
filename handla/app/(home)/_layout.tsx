import { Tabs } from "expo-router";

import TabBar, { type TabItem } from "../../components/TabBar";
import { GroupsIcon, HomeIcon, ListIcon, ProfileIcon } from "../../assets/icons";

// Central place to pair each route with the label and icon shown in the bar.
const TAB_CONFIG: Record<string, { label: string; Icon: TabItem["Icon"] }> = {
  index: { label: "Hjem", Icon: HomeIcon },
  shoppinglists: { label: "Lister", Icon: ListIcon },
  groups: { label: "Grupper", Icon: GroupsIcon },
  profile: { label: "Profil", Icon: ProfileIcon },
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigation }) => {
        const currentRoute = state.routes[state.index];
        const activeKey = currentRoute?.name ?? "";

        // Translate Expo Router state into the structure that our custom TabBar expects.
        const items = state.routes
          .map((route) => {
            const config = TAB_CONFIG[route.name];
            if (!config) {
              return null;
            }
            return { key: route.name, label: config.label, Icon: config.Icon };
          })
          .filter((item): item is TabItem => item !== null);

        return (
          <TabBar
            activeKey={activeKey}
            items={items}
            onSelect={(key) => {
              if (key === activeKey) {
                return;
              }
              navigation.navigate(key as never);
            }}
          />
        );
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Hjem" }} />
      <Tabs.Screen name="shoppinglists" options={{ title: "Lister" }} />
      <Tabs.Screen name="groups" options={{ title: "Grupper" }} />
      <Tabs.Screen name="profile" options={{ title: "Profil" }} />
    </Tabs>
  );
}

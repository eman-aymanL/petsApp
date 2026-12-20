import React, {ComponentProps} from 'react';
import {Pressable, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Ionicons from '@react-native-vector-icons/ionicons';

type IconName = ComponentProps<typeof Ionicons>['name'];

export type TabKey = 'home' | 'help' | 'ai' | 'adopt';

interface TabItem {
  key: TabKey;
  label: string;
  icon: IconName;
  activeIcon: IconName;
}

const leftTabs: TabItem[] = [
  {key: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home'},
  {key: 'help', label: 'Help', icon: 'heart-outline', activeIcon: 'heart'},
];

const rightTabs: TabItem[] = [
  {key: 'ai', label: 'AI', icon: 'sparkles-outline', activeIcon: 'sparkles'},
  {key: 'adopt', label: 'Adopt', icon: 'paw-outline', activeIcon: 'paw'},
];

interface NavItemProps {
  item: TabItem;
  active: boolean;
  onPress?: () => void;
}

function NavItem({item, active, onPress}: NavItemProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`flex-1 items-center rounded-full py-1 ${
        active ? 'bg-nav-accent/20' : ''
      }`}>
      <Ionicons
        name={active ? item.activeIcon : item.icon}
        size={20}
        color={active ? '#A9C79E' : 'rgba(255,255,255,0.8)'}
      />
      <Text
        className={`text-[11px] font-bold ${
          active ? 'text-nav-accent' : 'text-white/80'
        }`}>
        {item.label}
      </Text>
    </Pressable>
  );
}

interface BottomNavBarProps {
  activeTab: TabKey;
  onTabPress?: (tab: TabKey) => void;
  onCreatePress?: () => void;
}

function BottomNavBar({activeTab, onTabPress, onCreatePress}: BottomNavBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="absolute left-4 right-4 flex-row items-center rounded-full bg-nav-surface px-3 py-2 shadow-lg"
      style={{bottom: insets.bottom + 16}}>
      {leftTabs.map(item => (
        <NavItem
          key={item.key}
          item={item}
          active={activeTab === item.key}
          onPress={() => onTabPress?.(item.key)}
        />
      ))}
      <View className="flex-1 items-center">
        <Pressable
          onPress={onCreatePress}
          className="-mt-5 h-12 w-12 items-center justify-center rounded-full border-2 border-surface bg-primary">
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </Pressable>
      </View>
      {rightTabs.map(item => (
        <NavItem
          key={item.key}
          item={item}
          active={activeTab === item.key}
          onPress={() => onTabPress?.(item.key)}
        />
      ))}
    </View>
  );
}

export default BottomNavBar;
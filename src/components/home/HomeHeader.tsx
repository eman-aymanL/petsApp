import React from 'react';
import {Image, Pressable, Text, View} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
interface HomeHeaderProps {
  avatarUrl?: string;
  hasUnreadNotifications?: boolean;
  onNotificationsPress?: () => void;
  onProfilePress?: () => void;
}

function HomeHeader({
  avatarUrl,
  hasUnreadNotifications = false,
  onNotificationsPress,
  onProfilePress,
}: HomeHeaderProps) {
  return (
    <View className="flex-row items-center justify-between bg-surface px-4 pb-3 pt-4">
      <View className="flex-row items-center">
        <Image
  source={require('../../assets/images/logo.jpeg')}
  resizeMode="contain"
  className="mr-2 h-11 w-11 rounded-full border border-outline bg-white"
/>
        <Text className="text-xl font-bold text-primary">wanees</Text>
      </View>
      <View className="flex-row items-center">
        <Pressable
          onPress={onNotificationsPress}
          className="mr-2 h-10 w-10 items-center justify-center rounded-full border border-outline bg-surface-card">
          <Ionicons name="notifications-outline" size={20} color="#1E2421" />
          {hasUnreadNotifications && (
            <View className="absolute right-2.5 top-2 h-2 w-2 rounded-full bg-urgent" />
          )}
        </Pressable>
        <Pressable
          onPress={onProfilePress}
          className="h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-secondary bg-surface-card">
          {avatarUrl ? (
            <Image source={{uri: avatarUrl}} className="h-full w-full" />
          ) : (
            <Ionicons name="person" size={20} color="#59605A" />
          )}
        </Pressable>
      </View>
    </View>
  );
}

export default HomeHeader;
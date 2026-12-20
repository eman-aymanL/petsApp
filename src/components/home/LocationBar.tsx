import React from 'react';
import {Pressable, Text, View} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
interface LocationBarProps {
  locationLabel?: string;
  onLocationPress?: () => void;
  onVetsPress?: () => void;
}

function LocationBar({
  locationLabel = 'Near me',
  onLocationPress,
  onVetsPress,
}: LocationBarProps) {
  return (
    <View className="flex-row items-center justify-between">
      <Pressable onPress={onLocationPress} className="flex-row items-center">
        <Ionicons name="location" size={18} color="#38614B" />
        <Text className="mx-1 text-sm font-bold text-on-surface">
          {locationLabel}
        </Text>
        <Ionicons name="chevron-down" size={18} color="#59605A" />
      </Pressable>
      <Pressable
        onPress={onVetsPress}
        className="flex-row items-center rounded-full border border-secondary bg-secondary-container px-3 py-1">
        <Ionicons name="medkit" size={16} color="#1E3619" />
        <Text className="ml-1 text-xs font-bold text-on-secondary-container">
          Vets
        </Text>
      </Pressable>
    </View>
  );
}

export default LocationBar;
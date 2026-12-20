import React from 'react';
import {Pressable, Text, View} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

interface SectionHeaderProps {
  title: string;
  onSeeMore?: () => void;
}

function SectionHeader({title, onSeeMore}: SectionHeaderProps) {
  return (
    <View className="flex-row items-center justify-between">
      <Text className="text-xl font-bold text-on-surface">{title}</Text>
      <Pressable
        onPress={onSeeMore}
        className="flex-row items-center rounded-full bg-secondary-container px-3 py-1">
        <Text className="mr-1 text-xs font-bold text-on-secondary-container">
          See more
        </Text>
        <Ionicons name="arrow-forward" size={16} color="#1E3619" />
      </Pressable>
    </View>
  );
}

export default SectionHeader;
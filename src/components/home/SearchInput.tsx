import React from 'react';
import {TextInput, View} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

function SearchInput({
  value,
  onChangeText,
  placeholder = 'Search rescues, lost pets, or adoptions...',
}: SearchInputProps) {
  return (
    <View className="flex-row items-center rounded-full border border-outline bg-surface-card px-4">
      <Ionicons name="search" size={20} color="#59605A" />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#59605A"
        returnKeyType="search"
        className="ml-2 flex-1 py-2.5 text-sm text-on-surface"
      />
    </View>
  );
}

export default SearchInput;
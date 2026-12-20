import React from 'react';
import {Text, View} from 'react-native';

export type BadgeVariant = 'urgent' | 'secondary' | 'tertiary';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
}

const containerStyles: Record<BadgeVariant, string> = {
  urgent: 'bg-urgent-container border border-urgent',
  secondary: 'bg-secondary-container',
  tertiary: 'bg-tertiary-container',
};

const textStyles: Record<BadgeVariant, string> = {
  urgent: 'text-on-urgent-container',
  secondary: 'text-on-secondary-container',
  tertiary: 'text-on-tertiary-container',
};

function Badge({label, variant = 'secondary'}: BadgeProps) {
  return (
    <View
      className={`flex-row items-center rounded-full px-2 py-0.5 ${containerStyles[variant]}`}>
      {variant === 'urgent' && (
        <View className="mr-1.5 h-1.5 w-1.5 rounded-full bg-urgent" />
      )}
      <Text className={`text-[11px] font-bold ${textStyles[variant]}`}>
        {label}
      </Text>
    </View>
  );
}

export default Badge;
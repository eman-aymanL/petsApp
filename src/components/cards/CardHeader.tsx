import React from 'react';
import {Text, View} from 'react-native';
import Badge, {BadgeVariant} from '../common/Badge';

interface CardHeaderProps {
  label: string;
  variant: BadgeVariant;
  distanceKm: number;
}

function CardHeader({label, variant, distanceKm}: CardHeaderProps) {
  return (
    <View className="flex-row items-center justify-between">
      <Badge label={label} variant={variant} />
      <Text className="text-[11px] font-semibold text-on-surface-variant">
        {distanceKm.toFixed(1)} km
      </Text>
    </View>
  );
}

export default CardHeader;
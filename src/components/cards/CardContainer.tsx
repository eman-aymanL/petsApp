import React, {ReactNode} from 'react';
import {View} from 'react-native';

function CardContainer({children}: {children: ReactNode}) {
  return (
    <View className="w-[264px] justify-between gap-2 rounded-lg border border-outline bg-surface-card p-3">
      {children}
    </View>
  );
}

export default CardContainer;
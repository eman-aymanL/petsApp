import React, {ReactElement} from 'react';
import {FlatList, View} from 'react-native';
import SectionHeader from './SectionHeader';

interface FeedSectionProps<T> {
  title: string;
  data: T[];
  keyExtractor: (item: T) => string;
  renderItem: (item: T) => ReactElement;
  onSeeMore?: () => void;
}

function FeedSection<T>({
  title,
  data,
  keyExtractor,
  renderItem,
  onSeeMore,
}: FeedSectionProps<T>) {
  return (
    <View className="gap-3">
      <View className="px-4">
        <SectionHeader title={title} onSeeMore={onSeeMore} />
      </View>
      <FlatList
        horizontal
        data={data}
        keyExtractor={keyExtractor}
        renderItem={({item}) => renderItem(item)}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{paddingHorizontal: 16, gap: 12}}
      />
    </View>
  );
}

export default FeedSection;
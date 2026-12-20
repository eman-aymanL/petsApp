import React from 'react';
import {Pressable, Text, View} from 'react-native';
import {LostFoundPost} from '../../types/feed';
import {timeAgo} from '../../utils/timeAgo';
import CardContainer from './CardContainer';
import CardHeader from './CardHeader';
import PostImage from './PostImage';

const typeConfig = {
  LOST: {label: 'LOST PET', variant: 'tertiary', action: 'Report Sighting'},
  FOUND: {label: 'FOUND PET', variant: 'secondary', action: 'View Details'},
} as const;

interface LostFoundCardProps {
  post: LostFoundPost;
  onPress?: (post: LostFoundPost) => void;
}

function LostFoundCard({post, onPress}: LostFoundCardProps) {
  const {label, variant, action} = typeConfig[post.type];

  return (
    <CardContainer>
      <View className="gap-2">
        <CardHeader
          label={label}
          variant={variant}
          distanceKm={post.distanceKm}
        />
        <PostImage uri={post.imageUrl} />
        <Text className="text-base font-bold text-on-surface-card">
          {post.title}
        </Text>
        <Text className="text-xs text-on-surface-variant">
          {post.description}
        </Text>
      </View>
      <View className="flex-row items-center justify-between border-t border-outline pt-2">
        <Text className="text-xs text-on-surface-variant">
          {timeAgo(post.createdAt)}
        </Text>
        <Pressable
          onPress={() => onPress?.(post)}
          className="rounded-full bg-secondary-container px-3 py-1">
          <Text className="text-[11px] font-bold text-on-secondary-container">
            {action}
          </Text>
        </Pressable>
      </View>
    </CardContainer>
  );
}

export default LostFoundCard;
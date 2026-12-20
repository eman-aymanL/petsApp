import React from 'react';
import {Pressable, Text, View} from 'react-native';
import {HelpPost} from '../../types/feed';
import CardContainer from './CardContainer';
import CardHeader from './CardHeader';
import PostImage from './PostImage';

const categoryConfig = {
  URGENT: {label: 'URGENT', variant: 'urgent'},
  FOSTER: {label: 'FOSTER', variant: 'secondary'},
  MEDICAL_AID: {label: 'MEDICAL AID', variant: 'tertiary'},
} as const;

interface HelpPostCardProps {
  post: HelpPost;
  onPress?: (post: HelpPost) => void;
}

function HelpPostCard({post, onPress}: HelpPostCardProps) {
  const {label, variant} = categoryConfig[post.category];

  return (
    <CardContainer>
      <View className="gap-2">
        <CardHeader
          label={label}
          variant={variant}
          distanceKm={post.distanceKm}
        />
        <PostImage uri={post.imageUrl} sensitive={post.isSensitive} />
        <Text className="text-base font-bold text-on-surface-card">
          {post.title}
        </Text>
        <Text className="text-xs text-on-surface-variant">
          {post.description}
        </Text>
      </View>
      <View className="flex-row items-center justify-between border-t border-outline pt-2">
        <Text className="text-[11px] font-bold text-on-surface">
          {post.helpersCount} helpers
        </Text>
        <Pressable
          onPress={() => onPress?.(post)}
          className="rounded-full bg-primary px-3 py-1">
          <Text className="text-[11px] font-bold text-on-primary">
            Offer Help
          </Text>
        </Pressable>
      </View>
    </CardContainer>
  );
}

export default HelpPostCard;
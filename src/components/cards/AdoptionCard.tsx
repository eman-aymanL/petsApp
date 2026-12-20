import React from 'react';
import {Pressable, Text, View} from 'react-native';
import {AdoptionPost} from '../../types/feed';
import CardContainer from './CardContainer';
import CardHeader from './CardHeader';
import PostImage from './PostImage';

interface AdoptionCardProps {
  post: AdoptionPost;
  onPress?: (post: AdoptionPost) => void;
}

function AdoptionCard({post, onPress}: AdoptionCardProps) {
  return (
    <CardContainer>
      <View className="gap-2">
        <CardHeader
          label={post.tag}
          variant="secondary"
          distanceKm={post.distanceKm}
        />
        <PostImage uri={post.imageUrl} />
        <Text className="text-base font-bold text-on-surface-card">
          {post.name} • {post.ageLabel}
        </Text>
        <Text className="text-xs text-on-surface-variant">
          {post.description}
        </Text>
      </View>
      <Pressable
        onPress={() => onPress?.(post)}
        className="items-center rounded-full bg-primary py-1.5">
        <Text className="text-[11px] font-bold text-on-primary">
          Meet {post.name}
        </Text>
      </Pressable>
    </CardContainer>
  );
}

export default AdoptionCard;
import React, {useState} from 'react';
import {Image, Pressable, Text, View} from 'react-native';

interface PostImageProps {
  uri: string;
  sensitive?: boolean;
}

function PostImage({uri, sensitive = false}: PostImageProps) {
  const [hidden, setHidden] = useState(sensitive);

  return (
    <View className="h-36 overflow-hidden rounded-md bg-surface-container-low">
      <Image
        source={{uri}}
        className="h-full w-full"
        resizeMode="cover"
        blurRadius={hidden ? 25 : 0}
      />
      {hidden && (
        <View className="absolute bottom-0 left-0 right-0 top-0 items-center justify-center bg-nav-surface/50">
          <Pressable
            onPress={() => setHidden(false)}
            className="rounded-full bg-surface-card px-3 py-1">
            <Text className="text-[11px] font-bold text-on-surface">
              Show Photo
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

export default PostImage;
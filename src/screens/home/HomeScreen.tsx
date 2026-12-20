import React, {useState} from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useHomeFeed} from '../../hooks/useHomeFeed';
import AdoptionCard from '../../components/cards/AdoptionCard';
import HelpPostCard from '../../components/cards/HelpPostCard';
import LostFoundCard from '../../components/cards/LostFoundCard';
import BottomNavBar from '../../components/common/BottomNavBar';
import FeedSection from '../../components/common/FeedSection';
import HomeHeader from '../../components/home/HomeHeader';
import LocationBar from '../../components/home/LocationBar';
import SearchInput from '../../components/home/SearchInput';

function HomeScreen() {
  const insets = useSafeAreaInsets();
  const {data, loading, error, refetch} = useHomeFeed();
  const [query, setQuery] = useState('');

  return (
    <View className="flex-1 bg-surface" style={{paddingTop: insets.top}}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        stickyHeaderIndices={[0]}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 140}}>
        <HomeHeader hasUnreadNotifications />

        <View className="mt-2 gap-3 px-4">
          <LocationBar />
          <SearchInput value={query} onChangeText={setQuery} />
        </View>

        <View className="mt-6 gap-6">
          {loading && <ActivityIndicator color="#38614B" />}

          {error && (
            <View className="items-center px-4">
              <Text className="mb-2 text-sm text-on-surface-variant">
                {error}
              </Text>
              <Pressable
                onPress={refetch}
                className="rounded-full bg-primary px-4 py-2">
                <Text className="text-xs font-bold text-on-primary">Retry</Text>
              </Pressable>
            </View>
          )}

          {data && (
            <>
              <FeedSection
                title="Help a Pet"
                data={data.helpPosts}
                keyExtractor={post => post.id}
                renderItem={post => <HelpPostCard post={post} />}
              />
              <FeedSection
                title="Find a Pet"
                data={data.lostFoundPosts}
                keyExtractor={post => post.id}
                renderItem={post => <LostFoundCard post={post} />}
              />
              <FeedSection
                title="Adopt a Pet"
                data={data.adoptionPosts}
                keyExtractor={post => post.id}
                renderItem={post => <AdoptionCard post={post} />}
              />
            </>
          )}
        </View>
      </ScrollView>
      <BottomNavBar activeTab="home" />
    </View>
  );
}

export default HomeScreen;
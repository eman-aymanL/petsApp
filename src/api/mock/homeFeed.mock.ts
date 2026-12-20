import {Image} from 'react-native';
import {HomeFeed} from '../../types/feed';

const hoursAgo = (hours: number) =>
  new Date(Date.now() - hours * 3600 * 1000).toISOString();

const photos = [
  require('../../assets/images/homeImages/1.jpg'),
  require('../../assets/images/homeImages/2.jpg'),
  require('../../assets/images/homeImages/3.jpg'),
  require('../../assets/images/homeImages/4.jpg'),
  require('../../assets/images/homeImages/5.jpg'),
  require('../../assets/images/homeImages/6.jpg'),
  require('../../assets/images/homeImages/7.jpg'),
  require('../../assets/images/homeImages/8.jpg'),
  require('../../assets/images/homeImages/9.jpg'),
].map(source => Image.resolveAssetSource(source)?.uri ?? '');
export const mockHomeFeed: HomeFeed = {
  helpPosts: [
    {
      id: 'h1',
      category: 'URGENT',
      title: 'Injured Ginger Kitten',
      description: 'Needs transport to PetCare 24h Clinic in Maadi.',
       imageUrl: photos[0],
      distanceKm: 1.8,
      helpersCount: 24,
      isSensitive: true,
    },
    {
      id: 'h2',
      category: 'FOSTER',
      title: '2-Week Orphaned Kitten',
      description: 'Needs 10-day foster in Zamalek. Supplies provided.',
      imageUrl: photos[1],
      distanceKm: 5.9,
      helpersCount: 9,
      isSensitive: false,
    },
    {
      id: 'h3',
      category: 'MEDICAL_AID',
      title: 'Post-Op Recovery Support',
      description: 'Needs daily bandage check near Heliopolis.',
      imageUrl: photos[2],
      distanceKm: 4.1,
      helpersCount: 12,
      isSensitive: false,
    },
  ],
  lostFoundPosts: [
    {
      id: 'l1',
      type: 'LOST',
      title: 'Missing: "Simba"',
      description: 'Seen near Gezira Club with green collar.',
      imageUrl: photos[3],
      distanceKm: 3.2,
      createdAt: hoursAgo(2),
    },
    {
      id: 'l2',
      type: 'FOUND',
      title: 'Found: Fluffy Cat',
      description: 'Safe indoors near Degla Street 9.',
      imageUrl: photos[4],
      distanceKm: 2.1,
      createdAt: hoursAgo(4),
    },
    {
      id: 'l3',
      type: 'LOST',
      title: 'Missing: "Bandit"',
      description: 'Orange tabby last seen in Dokki.',
      imageUrl: photos[5],
      distanceKm: 4.8,
      createdAt: hoursAgo(6),
    },
  ],
  adoptionPosts: [
    {
      id: 'a1',
      name: 'Lulu',
      ageLabel: '1 yr',
      tag: 'VACCINATED',
      description: 'Calm indoor cat • Heliopolis Shelter',
      imageUrl: photos[6],
      distanceKm: 4.5,
    },
    {
      id: 'a2',
      name: 'Buddy',
      ageLabel: '2 yrs',
      tag: 'NEUTERED',
      description: 'Kid-friendly • Maadi Rescue Haven',
     imageUrl: photos[7],
      distanceKm: 6.1,
    },
    {
      id: 'a3',
      name: 'Simsim',
      ageLabel: '3 mos',
      tag: 'KITTEN',
      description: 'Playful & litter-trained • Zamalek',
      imageUrl: photos[8],
      distanceKm: 2.3,
    },
  ],
};
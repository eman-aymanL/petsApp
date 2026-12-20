import {HomeFeed} from '../types/feed';
import {mockHomeFeed} from './mock/homeFeed.mock';

export async function getHomeFeed(): Promise<HomeFeed> {
  return new Promise(resolve => {
    setTimeout(() => resolve(mockHomeFeed), 600);
  });
}
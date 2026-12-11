import { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Category } from '../types/item';

type IconName = ComponentProps<typeof Ionicons>['name'];

export const CATEGORY_ICONS: Record<Category, IconName> = {
  dairy: 'cube-outline',
  drinks: 'cafe-outline',
  produce: 'leaf-outline',
  meat: 'restaurant-outline',
  pantry: 'basket-outline',
  other: 'pricetag-outline',
};
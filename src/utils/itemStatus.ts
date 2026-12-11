import { fromYMD } from './date';
import { Item, ItemStatus } from '../types/item';

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const daysLeft = (expiryDate: string) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // sets it to local midnight
  return Math.round((fromYMD(expiryDate).getTime() - today.getTime()) / MS_PER_DAY);
};

export const getStatus = (item: Item): ItemStatus => {
    
    item.status = item.status === 'used' ? 'used' : daysLeft(item.expiryDate) < 0 ? 'expired' : 'active';

    return item.status;

};
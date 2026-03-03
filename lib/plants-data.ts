import { ImageSourcePropType } from 'react-native';

export type Plant = {
  id: string;
  name: string;
  plot: string;
  health: string;
  healthColor: 'success' | 'warning' | 'danger';
  humidity: number;
  lastCheck: string;
  image: ImageSourcePropType | null;
  notes?: string;
};

export const INITIAL_PLANTS: Plant[] = [
  {
    id: '1',
    name: 'ข้าวหอมมะลิ',
    plot: 'แปลงที่ 1 - ทิศเหนือ',
    health: 'สุขภาพดีเยี่ยม',
    healthColor: 'success',
    humidity: 82,
    lastCheck: '10 นาทีที่แล้ว',
    image: require('../assets/images/plant-card-icon.png'),
  },
  {
    id: '2',
    name: 'มอนสเตอร่า',
    plot: 'แปลงที่ 2 - หลังบ้าน',
    health: 'สมบูรณ์ดี',
    healthColor: 'success',
    humidity: 75,
    lastCheck: '1 ชม. ที่แล้ว',
    image: require('../assets/images/paen.png'),
  },
  {
    id: '3',
    name: 'พริก',
    plot: 'แปลงที่ 3 - โรงเรือน',
    health: 'ต้องดูแล',
    healthColor: 'warning',
    humidity: 45,
    lastCheck: '2 ชม. ที่แล้ว',
    image: null,
  },
];

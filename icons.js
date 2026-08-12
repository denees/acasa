import Svg, { Path, Circle, Polygon, Rect } from 'react-native-svg';

export const Check = ({ size = 20, color = '#000' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M5 13l4 4L19 7" fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const ChevronRight = ({ size = 18, color = '#000' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M9 6l6 6-6 6" fill="none" stroke={color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const Star = ({ size = 16, color = '#000' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M12 3l2.7 5.8 6.3.6-4.8 4.3 1.4 6.2L12 16.9 6.4 20l1.4-6.3-4.8-4.2 6.3-.7z" fill={color} />
  </Svg>
);

export const Pin = ({ size = 16, color = '#000' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Circle cx={12} cy={12} r={8.5} fill="none" stroke={color} strokeWidth={2} />
    <Circle cx={12} cy={12} r={3} fill={color} />
  </Svg>
);

export const Bell = ({ size = 22, color = '#000' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M12 3a5 5 0 00-5 5v3.2L5 15h14l-2-3.8V8a5 5 0 00-5-5z" fill={color} />
    <Path d="M9.5 18a2.5 2.5 0 005 0" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

export const Plus = ({ size = 19, color = '#000' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M12 5v14M5 12h14" stroke={color} strokeWidth={2.6} strokeLinecap="round" />
  </Svg>
);

export const Basket = ({ size = 19, color = '#000' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M4.5 9h15l-1.6 9.2a2 2 0 01-2 1.6H8.1a2 2 0 01-2-1.6L4.5 9z" fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />
    <Path d="M8 9V7a4 4 0 018 0v2" fill="none" stroke={color} strokeWidth={2} />
  </Svg>
);

export const Fix = ({ size = 19, color = '#000' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M8 16.5L14.5 10" stroke={color} strokeWidth={2.6} strokeLinecap="round" />
    <Circle cx={16.5} cy={8} r={3.1} fill="none" stroke={color} strokeWidth={2.2} />
    <Circle cx={7} cy={17.5} r={1.7} fill={color} />
  </Svg>
);

export const House = ({ size = 19, color = '#000' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M12 4.2l7.5 6.4c.3.26.3.7.03.98a.7.7 0 01-.48.2H18v7.2a1 1 0 01-1 1h-3.2v-5.3H10.2V20H7a1 1 0 01-1-1v-7.2h-1.05a.7.7 0 01-.48-.2c-.27-.28-.24-.72.03-.98L12 4.2z" fill={color} />
  </Svg>
);

export const HomeNav = ({ size = 21, color = '#000' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M4 11.5L12 5l8 6.5V19a1 1 0 01-1 1h-4.5v-5.5h-5V20H5a1 1 0 01-1-1v-7.5z" fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />
  </Svg>
);

export const Clock = ({ size = 14, color = '#000' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Circle cx={12} cy={12} r={8.5} fill="none" stroke={color} strokeWidth={2} />
    <Path d="M12 7.5V12l3.2 2" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const Logo = ({ size = 32 }) => (
  <Svg width={size} height={size} viewBox="0 0 512 512">
    <Rect width={512} height={512} rx={112} fill="#1E3A44" />
    <Polygon points="256,140 388,268 124,268" fill="#F5EFE1" />
    <Path d="M162,266 L350,266 L350,380 A16,16 0 0 1 334,396 L178,396 A16,16 0 0 1 162,380 Z" fill="#F5EFE1" />
    <Rect x={228} y={292} width={56} height={56} rx={6} fill="#C9902E" />
  </Svg>
);

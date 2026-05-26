import { Dimensions } from 'react-native';

const SCOPE = 'MODAL';
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
const sizes: Record<string, number> = {
  sm: 0.25,
  md: 0.5,
  lg: 0.75,
  full: 1,
};

export { SCOPE, screenWidth, screenHeight, sizes };

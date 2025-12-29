import { useColorScheme } from 'react-native';
import { useTheme } from 'react-native-paper';
import { lightTheme, darkTheme, AppTheme } from '@/theme';

export const useAppTheme = () => {
  const colorScheme = useColorScheme();
  const theme = useTheme<AppTheme>();
  const isDark = colorScheme === 'dark';

  return {
    theme,
    isDark,
    colors: isDark ? darkTheme.colors : lightTheme.colors,
  };
};


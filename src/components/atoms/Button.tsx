import { Button as PaperButton, ButtonProps } from 'react-native-paper';
import { StyleSheet } from 'react-native';

interface Props extends ButtonProps {
  fullWidth?: boolean;
}

export const Button = ({ fullWidth, style, ...props }: Props) => {
  return (
    <PaperButton
      style={[fullWidth && styles.fullWidth, style]}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  fullWidth: {
    width: '100%',
  },
});


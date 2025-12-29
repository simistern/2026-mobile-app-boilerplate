import { TextInput, TextInputProps } from 'react-native-paper';

interface Props extends Omit<TextInputProps, 'theme'> {}

export const Input = (props: Props) => {
  return <TextInput mode="outlined" {...props} />;
};


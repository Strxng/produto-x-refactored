// App.jsx
import { BaseToast, BaseToastProps, ErrorToast } from 'react-native-toast-message';

export const toastConfig = {
  success: (props: BaseToastProps) => {
    return (
      <BaseToast
        {...props}
        contentContainerStyle={{ paddingHorizontal: 15 }}
        text1Style={{
          fontSize: 15,
          fontWeight: '400'
        }}
      />
    )
  },
  error: (props: BaseToastProps) => {
    return (
      <ErrorToast
        {...props}
        style={{ borderLeftColor: 'red', marginTop: 20 }}
      />
    )
  },
};
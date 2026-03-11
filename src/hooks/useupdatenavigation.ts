import {useNavigation} from '@react-navigation/native';

export default function useNavigationUpdate() {
  const navigation = useNavigation<{
    navigate: (val: any, option?: any) => void;
    goBack: () => void;
  }>();
  return {navigation};
}

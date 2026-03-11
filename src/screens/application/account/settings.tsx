/* eslint-disable react-native/no-inline-styles */
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import color from '../../../navigators/color';
import SpacebetweenView from '../../../components/spacebetweencomponet';
import StyledText from '../../../components/styledtext';
import useNavigationUpdate from '../../../hooks/useupdatenavigation';
import CaretLeft from '../../../assets/svg/caretwithbackground';
import Addresses from '../../../assets/svg/settings';
import { IconTextActionButton } from '../cart/checkout';
import { useAppDispatch } from '../../../hooks/useDispatchHook';
import { setcomp, setmodal } from '../../../store/features/modal';
import ResetPasswordModal from '../settings/modals/ResetPasswordModal';
import ThemeModal from '../settings/modals/ThemeModal';
import LanguageModal from '../settings/modals/LanguageModal';

export default function SettingsScreen() {
  const { navigation } = useNavigationUpdate();
  const transaction: string[] = [
    'Reset Password',
    'Language Preferences',
    'Theme Settings',
  ];
  const dispatch = useAppDispatch();

  const open = (item: string) => {
    if (item === 'Reset Password') {
      dispatch(setcomp(<ResetPasswordModal />));
      dispatch(setmodal(true));
      return;
    }
    if (item === 'Language Preferences') {
      dispatch(setcomp(<LanguageModal />));
      dispatch(setmodal(true));
      return;
    }
    if (item === 'Theme Settings') {
      dispatch(setcomp(<ThemeModal />));
      dispatch(setmodal(true));
      return;
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <SpacebetweenView
        first={
          <Pressable
            onPress={() => navigation.goBack()}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingBottom: 16,
            }}
          >
            <CaretLeft width={30} height={30} />
            <StyledText
              text={'  Settings'}
              size={18}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={color.black}
            />
          </Pressable>
        }
        second={<View />}
      />
      <FlatList
        data={transaction}
        renderItem={({ item }) => (
          <IconTextActionButton
            icon={<Addresses />}
            text={item}
            action={() => open(item)}
            show={true}
          />
        )}
        showsVerticalScrollIndicator={false}
        keyExtractor={item => item}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, gap: 2, backgroundColor: '#fefefe8d', padding: 16 },
  img: {
    width: 80,
    height: 80,
    objectFit: 'cover',
    backgroundColor: color.white,
    borderRadius: 100,
    position: 'relative',
  },
});

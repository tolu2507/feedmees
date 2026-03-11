import React from 'react';
import { SafeAreaView, View, Pressable, StyleSheet } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import SpacebetweenView from '../../../components/spacebetweencomponet';
import StyledText from '../../../components/styledtext';
import useNavigationUpdate from '../../../hooks/useupdatenavigation';
import color from '../../../navigators/color';
import { useAppDispatch } from '../../../hooks/useDispatchHook';
import { setmodal, setcomp } from '../../../store/features/modal';
import ResetPasswordModal from './modals/ResetPasswordModal';
import ThemeModal from './modals/ThemeModal';
import LanguageModal from './modals/LanguageModal';

export default function SettingsScreen() {
  const { navigation } = useNavigationUpdate();
  const dispatch = useAppDispatch();

  const openReset = () => {
    dispatch(setcomp(<ResetPasswordModal />));
    dispatch(setmodal(true));
  };

  const openTheme = () => {
    dispatch(setcomp(<ThemeModal />));
    dispatch(setmodal(true));
  };

  const openLanguage = () => {
    dispatch(setcomp(<LanguageModal />));
    dispatch(setmodal(true));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View style={{ padding: 16 }}>
          <SpacebetweenView
            first={
              <Pressable onPress={() => navigation.goBack()}>
                <StyledText text={'Settings'} size={18} colors={color.black} />
              </Pressable>
            }
            second={<View />}
          />

          <View style={styles.card}>
            <Pressable onPress={openReset} style={styles.row}>
              <StyledText
                text={'Reset Password'}
                size={14}
                colors={color.black}
              />
              <StyledText
                text={'>'}
                size={14}
                colors={color.inputbordercolor}
              />
            </Pressable>
            <Pressable onPress={openTheme} style={styles.row}>
              <StyledText
                text={'Change Theme'}
                size={14}
                colors={color.black}
              />
              <StyledText
                text={'>'}
                size={14}
                colors={color.inputbordercolor}
              />
            </Pressable>
            <Pressable onPress={openLanguage} style={styles.row}>
              <StyledText
                text={'Language Preference'}
                size={14}
                colors={color.black}
              />
              <StyledText
                text={'>'}
                size={14}
                colors={color.inputbordercolor}
              />
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fefefe8d' },
  card: {
    backgroundColor: color.white,
    borderRadius: 12,
    paddingVertical: 8,
    marginTop: 20,
  },
  row: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: color.lightwhite,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

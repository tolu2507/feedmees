import {KeyboardAvoidingView, Platform, StyleSheet, View} from 'react-native';
import useNavigationUpdate from '../../../hooks/useupdatenavigation';
import Container from '../../../components/background';
import color from '../../../navigators/color';
import Button from '../../../components/button';
import {useMemo} from 'react';
import {ListSuccessHeader} from './components/listheadercomponent';
import {useAppDispatch} from '../../../hooks/useDispatchHook';
import {setToken} from '../../../store/features/satest';

export default function Success() {
  const {navigation} = useNavigationUpdate();
  const Header = useMemo(() => ListSuccessHeader({navigation}), [navigation]);
  const dispatch = useAppDispatch();

  return (
    <Container>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0} // tweak this if needed
      >
        <View style={styles.top}>{Header}</View>

        <View style={styles.bottom}>
          <Button
            text={'Continue'}
            action={() => dispatch(setToken('qwertyuiop12345678zxcvbnm'))}
            style={styles.started}
            textStyle={styles.strtext}
          />
        </View>
      </KeyboardAvoidingView>
    </Container>
  );
}

const styles = StyleSheet.create({
  v: {gap: 16, width: '100%', marginTop: 80, paddingHorizontal: 10},
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 10,
  },
  closeBtn: {
    position: 'absolute',
    right: 16,
    top: 10,
  },
  dragIndicator: {
    fontSize: 28,
    color: '#ccc',
  },
  sheet: {
    // position: 'absolute',
    // bottom: 0,
    height: '70%',
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
    paddingBottom: 20,
  },
  gaps: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'flex-end',
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  count: {flexDirection: 'row', gap: 10, alignItems: 'center'},
  image: {
    width: 30,
    height: 30,
    borderRadius: 30,
    objectFit: 'cover',
    borderWidth: 0.5,
    borderColor: color.lightwhite,
  },
  contentcontainer: {gap: 16},
  strtext: {fontSize: 16, fontFamily: 'Inter_18pt-Medium'},
  lgntext: {fontSize: 16, fontFamily: 'Inter_18pt-Medium', color: color.green},
  started: {flex: 1, backgroundColor: color.green, borderRadius: 8},
  container: {
    flex: 1,
    backgroundColor: color.white,
    justifyContent: 'space-between',
    flexDirection: 'column',
    padding: 16,
    paddingBottom: 32,
  },
  top: {gap: 12, flex: 1, paddingBottom: 32},
  bottom: {flexDirection: 'row', gap: 16},
  tracker: {
    flexDirection: 'row',
    gap: 6,
  },
  textspace: {gap: 12, alignItems: 'center'},
  activeicon: {
    width: 16,
    height: 8,
    backgroundColor: color.green,
    borderRadius: 20,
  },
  icon: {
    backgroundColor: color.lightwhite,
    borderRadius: 20,
    height: 8,
    width: 8,
  },
  login: {
    width: 120,
    borderRadius: 8,
    backgroundColor: color.lightwhite,
  },
});

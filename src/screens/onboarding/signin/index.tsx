import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import useNavigationUpdate from '../../../hooks/useupdatenavigation';
import Container from '../../../components/background';
import color from '../../../navigators/color';
import Button from '../../../components/button';
import {useMemo, useState} from 'react';
import {useAppSelector} from '../../../hooks/useDispatchHook';
import {appsettingState} from '../../../store/features/satest';
import {isEmailValid} from '../../../utils/validators';
import userAuth from '../../../services/onboardeing';
import {useApiClient} from '../../../hooks/useclienthook';
import {useToken} from '../../../hooks/useStateManagers';
import {ListHeader} from '../signup/components/listheadercomponent';
import {render} from '../signup/components/renderItem';
import {useToasts} from '../../../hooks/usetoast';
import {storeData} from '../../../utils/storage';

export default function Signin() {
  const {navigation} = useNavigationUpdate();
  //   const [show, setShow] = useState(false);
  const Header = useMemo(() => ListHeader({navigation}), [navigation]);
  const [email, setEmail] = useState({value: '', error: false});
  const [password, setPassword] = useState({value: '', error: false});
  const {focus} = useAppSelector(appsettingState);
  const client = useApiClient();
  const setToken = useToken((state: any) => state.updateToken);
  const setToast = useToasts((state: any) => state.updateToast);
  const [loading, setLoading] = useState(false);
  async function handleClickContinue() {
    setLoading(true);
    try {
      const response = await userAuth.signin(client, {
        email: email.value,
        password: password.value,
      });
      if (response.success === true) {
        console.log({response:response.data.session});
        const {access_token, expires_in, expires_at, refresh_token} = response.data.session;
        console.log({access_token, expires_in, expires_at, refresh_token});
        await storeData(
          {
            access_token,
            expires_in,
            expires_at,
            refresh_token,
            verifyType: 'email',
          },
          'user',
        );
        setToken({
          access_token,
          expires_in,
          expires_at,
          refresh_token,
          verifyType: 'email',
        });
        setToast({text: 'Signin Successfully', success: true});
      } else {
        setToast({text: response.error.message, success: false});
      }
    } catch (error: any) {
      console.log(error);
      setToast({text: 'Unable to log in User', success: false});
    } finally {
      setLoading(false);
    }
  }

  const handleChange = (val: string) => {
    if (focus === 'Email Address') {
      const error = !isEmailValid(val.trim());
      setEmail({value: val, error});
    } else if (focus === 'Password') {
      const error = val.trim().length === 0;
      setPassword({value: val, error});
    }
  };

  const data: {
    text: string;
    isNumber?: boolean;
    value: string;
    onChange: (val: string) => void;
    error: boolean;
  }[] = [
    {
      text: 'Email Address',
      value: email.value,
      onChange: handleChange,
      error: email.error,
    },
    {
      text: 'Password',
      value: password.value,
      onChange: handleChange,
      error: password.error,
    },
  ];
  return (
    <Container>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0} // tweak this if needed
      >
        <View style={styles.top}>
          <ScrollView
            contentContainerStyle={styles.contentcontainer}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}>
            {Header}
            {data.map((item, i) => (
              <View key={i + ''}>{render({item, action: () => {}})}</View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.bottom}>
          <Button
            text={'Continue'}
            action={handleClickContinue}
            style={styles.started}
            textStyle={styles.strtext}
            loading={loading}
          />
        </View>
      </KeyboardAvoidingView>
    </Container>
  );
}

const styles = StyleSheet.create({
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
  strtext: {fontSize: 16},
  lgntext: {fontSize: 16, color: color.green},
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

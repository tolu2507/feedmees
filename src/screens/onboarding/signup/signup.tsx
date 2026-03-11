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
import {ListHeader} from './components/listheadercomponent';
import {render} from './components/renderItem';
import {useAppSelector} from '../../../hooks/useDispatchHook';
import {appsettingState} from '../../../store/features/satest';
import {isEmailValid, isPhoneValid} from '../../../utils/validators';
import CountryModal from '../../../components/countrymodal';
import userAuth from '../../../services/onboardeing';
import {useApiClient} from '../../../hooks/useclienthook';
import {useToken} from '../../../hooks/useStateManagers';
import {useToasts} from '../../../hooks/usetoast';
import {storeData} from '../../../utils/storage';

export default function Signup() {
  const {navigation} = useNavigationUpdate();
  const [show, setShow] = useState(false);
  const Header = useMemo(() => ListHeader({navigation}), [navigation]);
  const [phone, setPhone] = useState({value: '', error: false});
  const [name, setName] = useState({value: '', error: false});
  const [last, setLast] = useState({value: '', error: false});
  const [email, setEmail] = useState({value: '', error: false});
  const [password, setPassword] = useState({value: '', error: false});
  const [code, setCode] = useState('');
  const {focus} = useAppSelector(appsettingState);
  const client = useApiClient();
  const setToken = useToken((state: any) => state.updateToken);
  const setToast = useToasts((state: any) => state.updateToast);
  const [loading, setLoading] = useState(false);
  async function handleClickContinue() {
    setLoading(true);
    try {
      const response = await userAuth.signup(client, {
        email: email.value,
        password: password.value,
        name: `${name.value} ${last.value}`,
      });
      if (response) {
        console.log('signuo =>',{response});
        const {access_token, expires_in, expires_at, refresh_token} = response;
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
        setToast({text: 'Signup Successfully', success: true});
      }
    } catch (error: any) {
      console.log(error);
      setToast({text: 'Unable to signup user', success: false});
    } finally {
      setLoading(false);
    }
  }

  const handleChange = (val: string) => {
    if (focus === 'Phone Number') {
      const error = !isPhoneValid(val);
      setPhone({value: val, error});
    } else if (focus === 'First Name') {
      const error = val.trim().length === 0;
      setName({value: val, error});
    } else if (focus === 'Last Name') {
      const error = val.trim().length === 0;
      setLast({value: val, error});
    } else if (focus === 'Email Address') {
      const error = !isEmailValid(val.trim());
      setEmail({value: val, error});
    } else if (focus === 'Password') {
      const error = val.trim().length === 0;
      setPassword({value: val, error});
    } else {
      // Referral Code (Optional, no validation)
      setCode(val);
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
      text: 'Phone Number',
      isNumber: true,
      value: phone.value,
      onChange: handleChange,
      error: phone.error,
    },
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
    {
      text: 'First Name',
      value: name.value,
      onChange: handleChange,
      error: name.error,
    },
    {
      text: 'Last Name',
      value: last.value,
      onChange: handleChange,
      error: last.error,
    },
    {
      text: 'Refferal Code (Optional)',
      value: code,
      onChange: handleChange,
      error: false,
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
              <View key={i + ''}>
                {render({item, action: () => setShow(!show)})}
              </View>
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
      {show && <CountryModal action={setShow} />}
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

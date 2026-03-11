import React, { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import StyledText from '../../../../components/styledtext';
import color from '../../../../navigators/color';
import { Input } from '../../../../components/input';
import Button from '../../../../components/button';
import { useAppDispatch } from '../../../../hooks/useDispatchHook';
import { setmodal, setcomp } from '../../../../store/features/modal';

export default function ResetPasswordModal() {
  const dispatch = useAppDispatch();
  const [current, setCurrent] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const onClose = () => {
    dispatch(setcomp(null));
    dispatch(setmodal(false));
  };

  const submit = async () => {
    if (!current || !password) {
      return;
    }
    if (password !== confirm) {
      return;
    }
    setLoading(true);
    // Mock server delay
    setTimeout(() => {
      setLoading(false);
      onClose();
    }, 900);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <StyledText text={'Reset Password'} size={16} colors={color.black} />
      </View>
      <View style={{ paddingHorizontal: 16 }}>
        <Input
          item={{
            text: 'Current Password',
            value: current,
            onChange: v => setCurrent(v),
            error: false,
          }}
        />
        <Input
          item={{
            text: 'New Password',
            value: password,
            onChange: v => setPassword(v),
            error: false,
          }}
        />
        <Input
          item={{
            text: 'Confirm Password',
            value: confirm,
            onChange: v => setConfirm(v),
            error: false,
          }}
        />
        <View style={{ marginTop: 16 }}>
          <Button text={'Save'} action={submit} loading={loading} />
        </View>
        <View style={{ height: 8 }} />
        <Pressable onPress={onClose}>
          <StyledText
            text={'Cancel'}
            size={14}
            colors={color.inputbordercolor}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 16 },
  header: { paddingHorizontal: 16, paddingBottom: 8 },
});

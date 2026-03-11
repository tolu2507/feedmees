import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import StyledText from '../../../../components/styledtext';
import color from '../../../../navigators/color';
import Button from '../../../../components/button';
import { useAppDispatch } from '../../../../hooks/useDispatchHook';
import { setmodal, setcomp } from '../../../../store/features/modal';
import { storeData, getData } from '../../../../utils/storage';

const OPTIONS = ['Light', 'Dark', 'System'];

export default function ThemeModal() {
  const dispatch = useAppDispatch();
  const [choice, setChoice] = useState('System');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const stored = await getData('app_theme');
      if (stored && typeof stored === 'string') setChoice(stored);
    })();
  }, []);

  const onClose = () => {
    dispatch(setcomp(null));
    dispatch(setmodal(false));
  };

  const save = async () => {
    setLoading(true);
    await storeData(choice, 'app_theme');
    setTimeout(() => {
      setLoading(false);
      onClose();
    }, 600);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <StyledText
          text={'Change Theme'}
          size={16}
          colors={color.black}
          family={''}
          align={undefined}
        />
      </View>
      <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
        {OPTIONS.map(opt => (
          <Pressable
            key={opt}
            onPress={() => setChoice(opt)}
            style={{
              paddingVertical: 12,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <StyledText
              text={opt}
              size={14}
              colors={color.black}
              family={''}
              align={undefined}
            />
            <StyledText
              text={choice === opt ? '●' : ''}
              size={14}
              colors={color.black}
              family={''}
              align={undefined}
            />
          </Pressable>
        ))}
        <View style={{ marginTop: 12 }}>
          <Button text={'Save'} action={save} loading={loading} />
        </View>
        <View style={{ height: 8 }} />
        <Pressable onPress={onClose}>
          <StyledText
            text={'Cancel'}
            size={14}
            colors={color.inputbordercolor}
            family={''}
            align={undefined}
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

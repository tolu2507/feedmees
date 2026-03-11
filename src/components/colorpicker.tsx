import {FlatList, Pressable, StyleSheet, Text, View} from 'react-native';
import color from '../navigators/color';
import {useState} from 'react';
import {colorpicker} from '../constant/colorspickerconst';
import {useAppDispatch, useAppSelector} from '../hooks/useDispatchHook';
import {appsettingState, setThemecolor} from '../store/features/satest';

const renderItem = ({
  item,
  action,
}: {
  item: string;
  action: (val: string) => void;
}) => (
  <Pressable
    onPress={() => action(item)}
    style={{
      backgroundColor: item,
      flex: 1,
      height: 32,
      borderRadius: 12,
      borderWidth: 3,
      borderColor: color.white,
    }}
  />
);

export default function ColorPicker({
  style,
  onFocus = () => {},
  name,
}: {
  style?: any;
  onFocus?: () => void;
  name: string;
}) {
  const {themecolor} = useAppSelector(appsettingState);
  const dispatch = useAppDispatch();
  const [show, setShow] = useState(false);
  return (
    <View
      style={{
        gap: 8,
        marginBottom: 20,
      }}>
      <Text style={styles.label}>Pick your brand color</Text>
      <Pressable
        onPress={() => setShow(!show)}
        onFocus={onFocus}
        style={[styles.input, {borderColor: themecolor}, style]}>
        <View style={[styles.colr, {backgroundColor: themecolor}]} />
        <Text style={{color: themecolor, fontSize: 14, fontWeight: '500'}}>
          {name}
        </Text>
        {show && (
          <View style={styles.absolute}>
            <FlatList
              data={colorpicker}
              keyExtractor={(item, index) => item + index}
              numColumns={3}
              renderItem={({item}) =>
                renderItem({
                  item,
                  action: (val: string) => {
                    //(val);
                    dispatch(setThemecolor(val));
                    setShow(!show);
                  },
                })
              }
              contentContainerStyle={{gap: 4}}
              scrollEnabled={true}
            />
          </View>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  colr: {
    width: 26,
    height: 26,
    borderRadius: 6,
  },
  absolute: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: 150,
    // maxHeight: 152,
    borderRadius: 6,
    backgroundColor: color.white,
    boxShadow: 'black',
    zIndex: 5,
    padding: 6,
    borderWidth: 0.5,
  },
  input: {
    borderWidth: 1,
    borderColor: color.inputbordercolor,
    paddingHorizontal: 6,
    paddingVertical: 6,
    borderRadius: 6,
    width: '100%',
    position: 'relative',
    flexDirection: 'row',
    gap: 6,
    // elevation: 2,
    alignItems: 'center',
  },
  label: {
    color: color.headertext,
    fontSize: 12,
    fontWeight: '400',
  },
});

import {FlatList, Pressable, StyleSheet, Text, View} from 'react-native';
import color from '../navigators/color';
import Plus from '../assets/svg/add';
import useNavigationUpdate from '../hooks/useupdatenavigation';

export default function FocusedSearch({
  setFocused,
}: {
  setFocused: (val: boolean) => void;
}) {
  const {navigation} = useNavigationUpdate();
  const data: {
    name: string;
    id: string;
    datas: {name: string; id: string}[];
  }[] = [
    {
      name: 'Job',
      id: 'job',
      datas: [{name: 'Dashboard', id: 'dashboard'}],
    },
    {
      name: 'Charity',
      id: 'charity',
      datas: [],
    },
    {
      name: 'Room',
      id: 'room',
      datas: [],
    },
    {
      name: 'Broadcast',
      id: 'broadcast',
      datas: [
        {id: 'boothark team', name: 'Boothark Team'},
        {name: 'Alumni', id: 'alunmni'},
      ],
    },
  ];

  return (
    <FlatList
      data={data}
      renderItem={({item}) => (
        <Pressable
          onPress={() => {
            setFocused(false);
            navigation.navigate('searchresult');
          }}
          style={({pressed}) => [
            pressed && {backgroundColor: color.oblack, width: '100%'},
          ]}>
          <View
            style={{
              width: '100%',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexDirection: 'row',
              paddingVertical: 10,
            }}>
            <Text style={styles.text}>{item.name}</Text>
            <Plus />
          </View>
        </Pressable>
      )}
      keyExtractor={it => it.id}
    />
  );
}

const styles = StyleSheet.create({
  text: {color: color.black, fontSize: 14, fontWeight: '400'},
});

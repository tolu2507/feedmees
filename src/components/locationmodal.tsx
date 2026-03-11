/* eslint-disable react-native/no-inline-styles */
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import color from '../navigators/color';
import StyledText from './styledtext';
import { Text } from 'react-native-gesture-handler';
import { BottomSheetModal } from './bottomsheet';
import { useAddress } from '../hooks/useStateManagers';
import { Locators } from '../interface/application/address';
import AddresIcon from '../assets/svg/addressicon';

export default function LocationModal({
  action,
}: {
  action: (val: boolean) => void;
}) {
  const locations: Locators[] = useAddress((state: any) => state.locations);
  const location: Locators = useAddress((state: any) => state.location);
  const setLocation = useAddress((state: any) => state.updateLocation);
  return (
    <BottomSheetModal
      onExitComplete={() => console.log('Animation done')}
      style={styles.gaps}
    >
      <Pressable onPress={() => action(false)} style={{ flex: 1 }} />
      <View style={styles.sheet}>
        <View style={styles.header}>
          <Text style={styles.dragIndicator} />
          <Pressable onPress={() => action(false)} style={styles.closeBtn}>
            <Text style={{ fontSize: 16, color: '#ccc' }}>✕</Text>
          </Pressable>
        </View>
        <FlatList
          data={locations}
          renderItem={({ item }) => {
            return (
              <Pressable
                onPress={() => {
                  setLocation(item);
                  action(false);
                }}
                style={({ pressed }) => [
                  {
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottomWidth: location.id === item.id ? 0 : 1.5,
                    borderBottomColor: color.lightwhite,
                    paddingVertical: 8,
                    paddingHorizontal: 16,
                    backgroundColor:
                      location.id === item.id ? color.lightgreen : color.white,
                    borderRadius: location.id === item.id ? 12 : 0,
                  },
                  pressed && { backgroundColor: color.lightwhite },
                ]}
              >
                <Pressable
                  onPress={() => {
                    setLocation(item);
                    action(false);
                  }}
                  style={styles.count}
                >
                  <AddresIcon width={24} height={24} />
                  <StyledText
                    text={item.name}
                    size={12}
                    family={'Proxima Nova Alt Semibold'}
                    align={'right'}
                    colors={color.black}
                    clicked={() => {
                      setLocation(item);
                      action(false);
                    }}
                    lineHeight={24}
                  />
                </Pressable>
                <StyledText
                  text={'N ' + item.price}
                  size={12}
                  family={'Proxima Nova Alt Semibold'}
                  align={'right'}
                  colors={color.green}
                  clicked={() => {
                    setLocation(item);
                    action(false);
                  }}
                  lineHeight={24}
                />
              </Pressable>
            );
          }}
          ListHeaderComponent={
            <StyledText
              text={'Local Government Area'}
              size={13}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={color.black}
              clicked={() => {}}
              lineHeight={24}
            />
          }
          ListHeaderComponentStyle={{ paddingBottom: 20, paddingLeft: 14 }}
        />
      </View>
    </BottomSheetModal>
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
    height: '60%',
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
  count: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  image: {
    width: 30,
    height: 30,
    borderRadius: 30,
    objectFit: 'cover',
    borderWidth: 0.5,
    borderColor: color.lightwhite,
  },
  contentcontainer: { gap: 16 },
  strtext: { fontSize: 16, fontFamily: 'Inter_18pt-Medium' },
  lgntext: {
    fontSize: 16,
    fontFamily: 'Inter_18pt-Medium',
    color: color.green,
  },
  started: { flex: 1, backgroundColor: color.green, borderRadius: 8 },
  container: {
    flex: 1,
    backgroundColor: color.white,
    justifyContent: 'space-between',
    flexDirection: 'column',
    padding: 16,
    paddingBottom: 32,
  },
  top: { gap: 12, flex: 1, paddingBottom: 32 },
  bottom: { flexDirection: 'row', gap: 16 },
  tracker: {
    flexDirection: 'row',
    gap: 6,
  },
  textspace: { gap: 12, alignItems: 'center' },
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

import {Pressable, View} from 'react-native';
import color from '../navigators/color';
import {ReactNode} from 'react';
import {useAppDispatch, useAppSelector} from '../hooks/useDispatchHook';
import {modalState, setcomp, setmodal} from '../store/features/modal';

export default function ModalComponent({children}: {children: ReactNode}) {
  const modal = useAppSelector(modalState);
  const dispatch = useAppDispatch();
  return (
    <View style={{flex: 1, position: 'relative', backgroundColor: color.white}}>
      {modal.modal && (
        <View
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            // alignItems: 'center',
            backgroundColor: color.oblack,
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 10,
          }}>
          <Pressable
            onPress={() => {
              dispatch(setcomp(null));
              dispatch(setmodal(false));
            }}
            style={{flex: 1}}
          />
          <View
            style={{
              backgroundColor: color.white,
              borderTopRightRadius: 16,
              borderTopLeftRadius: 16,
              width: '100%',
              zIndex: 20,
              paddingBottom: 40,
            }}>
            {modal.comp}
          </View>
        </View>
      )}
      {children}
    </View>
  );
}

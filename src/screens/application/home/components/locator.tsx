/* eslint-disable react-native/no-inline-styles */
import {Pressable} from 'react-native';
import Location from '../../../../assets/svg/location';
import Down from '../../../../assets/svg/downarrow';
import StyledText from '../../../../components/styledtext';
import color from '../../../../navigators/color';
import {useAddress} from '../../../../hooks/useStateManagers';
import {Address} from '../../../../interface/application/address';

export default function Locator({action}: {action: () => void}) {
  const address: Address = useAddress((state: any) => state.addres);
  return (
    <Pressable
      onPress={action}
      style={{
        flexDirection: 'row',
        gap: 4,
        alignItems: 'center',
        width: '70%',
      }}>
      <Location onPress={action} />
      <StyledText
        text={
          address?.id
            ? `${address?.street} ${address.city} ${address.state}, ${address.country}`
            : 'Select Location'
        }
        size={12}
        family={'Proxima Nova Alt Semibold'}
        align={'left'}
        colors={address?.id ? color.green : color.gray}
        lineHeight={20}
        clicked={action}
      />
      <Down width={8} height={8} />
    </Pressable>
  );
}

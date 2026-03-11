/* eslint-disable react-native/no-inline-styles */
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import color from '../../../navigators/color';
import { ScrollView } from 'react-native-gesture-handler';
import SpacebetweenView from '../../../components/spacebetweencomponet';
import StyledText from '../../../components/styledtext';
import useNavigationUpdate from '../../../hooks/useupdatenavigation';
import CaretLeft from '../../../assets/svg/caretwithbackground';
import Edit from '../../../assets/svg/edit';
import Verified from '../../../assets/svg/verified';
import Camera from '../../../assets/svg/camera';
import { User, useUser } from '../../../hooks/useStateManagers';
import { launchCamera, CameraOptions } from 'react-native-image-picker';
import { storeData } from '../../../utils/storage';

// TODO: replace with your real upload endpoint
const UPLOAD_URL = 'https://example.com/api/upload-profile-image';

const DetailedSpaced = ({
  name,
  icon = 'edit',
  title,
  action = () => {},
}: {
  title: string;
  icon: 'verified' | 'edit';
  name: string;
  action?: () => void;
}) => {
  const icons = icon === 'verified' ? <Verified /> : <Edit />;
  return (
    <SpacebetweenView
      second={
        <Pressable
          onPress={action}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingBottom: 16,
          }}
        >
          <StyledText
            text={name + ' '}
            size={12}
            family={'Proxima Nova Alt Regular'}
            align={'left'}
            colors={color.black}
            lineHeight={22}
          />
          {icons}
        </Pressable>
      }
      first={
        <StyledText
          text={title}
          size={12}
          family={'Proxima Nova Alt Semibold'}
          align={'left'}
          colors={color.black}
          lineHeight={22}
        />
      }
    />
  );
};

export default function ProfileDetailScreen() {
  const { navigation } = useNavigationUpdate();
  const user: User = useUser((state: any) => state.user);
  const setUser = useUser((state: any) => state.updateUser);

  const handleCapture = async () => {
    const options: CameraOptions = {
      mediaType: 'photo',
      includeBase64: false,
      saveToPhotos: false,
      maxWidth: 800,
      maxHeight: 800,
      quality: 0.8,
    };
    try {
      launchCamera(options, async response => {
        if (response.didCancel) return;
        if (response.errorCode) {
          console.log(
            'Camera error:',
            response.errorMessage || response.errorCode,
          );
          return;
        }
        const asset = response.assets && response.assets[0];
        if (!asset) return;
        const fileUri = asset.uri;
        const name = asset.fileName || `photo_${Date.now()}.jpg`;
        const type = asset.type || 'image/jpeg';

        // Optimistically update local avatar preview
        const optimistic = { ...user, avatar_url: fileUri || null };
        setUser(optimistic);
        await storeData(optimistic, 'user_profile');

        // Upload as multipart/form-data
        try {
          if (fileUri) {
            const formData = new FormData();
            formData.append('file', {
              uri: fileUri,
              name,
              type,
            } as any);

            const res = await fetch(UPLOAD_URL, {
              method: 'POST',
              body: formData,
            });
            if (res.ok) {
              const json = await res.json();
              const remoteUrl =
                json?.data?.avatar_url || json?.avatar_url || null;
              if (remoteUrl) {
                const merged = { ...user, avatar_url: remoteUrl };
                setUser(merged);
                await storeData(merged, 'user_profile');
              }
            } else {
              console.log('Image upload failed', res.status);
            }
          }
        } catch (err) {
          console.log('upload err', err);
        }
      });
    } catch (err) {
      console.log('capture err', err);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        <SpacebetweenView
          first={
            <Pressable
              onPress={() => navigation.goBack()}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingBottom: 16,
              }}
            >
              <CaretLeft width={30} height={30} />
              <StyledText
                text={'  Profile Details'}
                size={16}
                lineHeight={26}
                family={'Proxima Nova Alt Semibold'}
                align={'left'}
                colors={color.black}
              />
            </Pressable>
          }
          second={<View />}
        />

        <View
          style={{
            backgroundColor: color.white,
            padding: 20,
            gap: 14,
            borderRadius: 12,
          }}
        >
          <Pressable
            onPress={handleCapture}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 30,
            }}
          >
            <Image
              source={
                user?.avatar_url
                  ? { uri: user?.avatar_url }
                  : require('../../../assets/images/orange.png')
              }
              style={styles.img}
              resizeMode="cover"
            />
            <View
              style={[
                styles.img,
                {
                  position: 'absolute',
                  overflow: 'hidden',
                  backgroundColor: 'transparent',
                  justifyContent: 'flex-end',
                },
              ]}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: color.lightwhite,
                  height: 30,
                }}
              >
                <Camera />
              </View>
            </View>
          </Pressable>
          <DetailedSpaced
            title={'First Name'}
            icon={'edit'}
            name={user?.display_name.split(' ')[0] + '' || ''}
          />
          <DetailedSpaced
            title={'Last Name'}
            icon={'edit'}
            name={user?.display_name.split(' ')[1] + '' || ''}
          />
          {/* <DetailedSpaced
            title={'Mobile Number'}
            icon={'verified'}
            name={'+2347038968337'}
          />
          <DetailedSpaced
            title={'Date of Birth'}
            icon={'edit'}
            name={user?.birthday ? user.birthday + '' : 'DD/MM/YYYY'}
          /> */}
          <DetailedSpaced
            title={'Role'}
            icon={'edit'}
            name={
              user?.role
                ? user?.role.toString().slice(0, 1).toLocaleUpperCase() +
                  user?.role.toString().slice(1).toLocaleLowerCase()
                : 'No role'
            }
          />
          <DetailedSpaced
            title={'Email Address'}
            icon={'edit'}
            name={user?.email || ''}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fefefe8d', padding: 16 },
  img: {
    width: 80,
    height: 80,
    objectFit: 'cover',
    backgroundColor: color.white,
    borderRadius: 100,
    position: 'relative',
  },
});

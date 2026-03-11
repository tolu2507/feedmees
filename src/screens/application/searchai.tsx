/* eslint-disable react-native/no-inline-styles */
import {
  Dimensions,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import CaretLeft from '../../assets/svg/caretwithbackground';
import LottieView from 'lottie-react-native';
import {PlatformPressable} from '@react-navigation/elements';
import {useApiClient} from '../../hooks/useclienthook';
import {Message, useAi} from '../../hooks/useAihook';
import color from '../../navigators/color';
import useNavigationUpdate from '../../hooks/useupdatenavigation';
import {User, useUser} from '../../hooks/useStateManagers';
import SpacebetweenView from '../../components/spacebetweencomponet';
import StyledText from '../../components/styledtext';

const {width, height} = Dimensions.get('window');

const Input = () => {
  const client = useApiClient();
  const updateMessage = useAi((state: any) => state.updateMessage);
  const updateMessages = useAi((state: any) => state.updateMessages);
  const chatAi = useAi((state: any) => state.chatWithAi);
  const messages: Message[] = useAi((state: any) => state.messages);
  const message: Message = useAi((state: any) => state.message);

  async function handleSend() {
    // Ensure the message has content before proceeding
    if (!message.content.trim()) {
      return;
    }

    // Add the user's message to the messages array
    const userMessage: Message = {role: 'user', content: message.content};
    updateMessages([userMessage, ...messages]);

    // Clear the input field
    updateMessage({role: '', content: ''});

    try {
      // Call the AI with the updated messages (including the new user message)
      const response = await chatAi(client, [userMessage, ...messages]);
      const modelMessage: Message = { role: 'model', content: response };
      console.log(modelMessage)

      // Append the AI response to the messages array
      updateMessages([modelMessage, userMessage, ...messages]);
    } catch (error: any) {
      console.log({error});
    }
  }

  return (
    <View style={{flexDirection: 'row', gap: 4, alignItems: 'center'}}>
      <View
        style={{
          flex: 1,
          padding: 10,
          borderRadius: 20,
          backgroundColor: '#eee',
        }}>
        <TextInput
          placeholder="Send Us A Message ..."
          placeholderTextColor={color.oblack}
          style={{width: '100%'}}
          value={message.content}
          onChangeText={(val: string) =>
            updateMessage({role: 'user', content: val})
          }
        />
      </View>
      <PlatformPressable onPress={handleSend}>
        <View style={styles.circle} />
      </PlatformPressable>
    </View>
  );
};

export default function SearchScreen() {
  const {navigation} = useNavigationUpdate();
  const messages: Message[] = useAi((state: any) => state.messages);
  const user: User = useUser((state: any) => state.user);
  const updateMessages = useAi((state: any) => state.updateMessages);

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0} // tweak this if needed
      >
        <SpacebetweenView
          first={
            <Pressable
              onPress={() => {
                updateMessages([]);
                navigation.goBack();
              }}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingBottom: 16,
              }}>
              <CaretLeft width={30} height={30} />
              <StyledText
                text={' Search'}
                size={18}
                family={'Proxima Nova Alt Semibold'}
                align={'left'}
                colors={color.black}
                lineHeight={24}
              />
            </Pressable>
          }
          second={<View />}
        />
        <View style={{flex: 1, marginVertical: 12}}>
          <FlatList
            inverted
            data={messages}
            renderItem={({item}) => <Card item={item} user={user} />}
            // ListFooterComponent={
            //   <Card item={{role: 'model', content: ''}} user={user} />
            // }
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{gap: 10}}
            keyExtractor={(item, index) => item.content + index}
            ListEmptyComponent={
              <View style={{width: width - 62, height: height / 2}}>
                <LottieView
                  source={require('../../assets/animations/NoData.json')}
                  autoPlay
                  loop
                  style={{flex: 1}}
                />
              </View>
            }
          />
        </View>
        <Input />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const Card = ({user, item}: {user: User; item: Message}) => (
  <View
    style={{
      justifyContent: item.role === 'user' ? 'flex-end' : 'flex-start',
      flexDirection: 'row',
      gap: 6,
    }}>
    {item.role !== 'user' && (
      <View
        style={{
          flexDirection: 'column',
          justifyContent: 'flex-end',
        }}>
        {item.role !== 'user' ? (
          <View style={[styles.img, styles.v]}>
            <StyledText
              text={item.role.slice(0, 1).toLocaleUpperCase()}
              size={14}
              family={'Proxima Nova Alt Bold'}
              align={'center'}
              colors={color.green}
              lineHeight={18}
            />
          </View>
        ) : user.avatar_url ? (
          <Image
            source={{uri: user.avatar_url || ''}}
            style={styles.img}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.img, styles.v]}>
            <StyledText
              text={item.role.slice(0, 1).toLocaleUpperCase()}
              size={14}
              family={'Proxima Nova Alt Bold'}
              align={'center'}
              colors={color.green}
              lineHeight={18}
            />
          </View>
        )}
      </View>
    )}
    <View
      style={{
        borderRadius: 12,
        maxWidth: 270,
        paddingHorizontal: 10,
        paddingVertical: 12,
        backgroundColor: color.lightwhite,
      }}>
      <StyledText
        text={item.content}
        size={14}
        family={'Proxima Nova Alt Semibold'}
        align={item.role === 'user' ? 'right' : 'left'}
        colors={color.black}
        lineHeight={18}
      />
    </View>
    {item.role === 'user' && (
      <View
        style={{
          flexDirection: 'column',
          justifyContent: 'flex-end',
        }}>
        {user.avatar_url ? (
          <Image
            source={{uri: user.avatar_url || ''}}
            style={styles.img}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.img, styles.v]}>
            <StyledText
              text={item.role.slice(0, 1).toLocaleUpperCase()}
              size={14}
              family={'Proxima Nova Alt Bold'}
              align={'center'}
              colors={color.green}
              lineHeight={18}
            />
          </View>
        )}
      </View>
    )}
  </View>
);

const styles = StyleSheet.create({
  v: {
    backgroundColor: color.lightgreen,
    width: 30,
    height: 30,
  },
  container: {flex: 1, gap: 2, backgroundColor: '#fefefe8d', padding: 16},
  img: {
    width: 24,
    height: 24,
    objectFit: 'cover',
    backgroundColor: color.white,
    borderRadius: 100,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {width: 30, height: 30, borderRadius: 30, backgroundColor: 'blue'},
});

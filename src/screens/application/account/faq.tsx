/* eslint-disable react-native/no-inline-styles */
import {FlatList, Pressable, StyleSheet, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import color from '../../../navigators/color';
import SpacebetweenView from '../../../components/spacebetweencomponet';
import StyledText from '../../../components/styledtext';
import useNavigationUpdate from '../../../hooks/useupdatenavigation';
import CaretLeft from '../../../assets/svg/caretwithbackground';
import {useState} from 'react';
interface QA {
  question: string;
  answer: string;
}

const data: QA[] = [
  {
    question: 'Do you deliver on Sundays?',
    answer: "No we don't deliver on Sundays",
  },
  {
    question: 'How fast can I get my items?',
    answer: '4-6 hours after the order has been placed',
  },
  {
    question: "What's the delivery fee to x location",
    answer: 'Mainland 2500-3000, Island 3500-4000',
  },
  {
    question: 'Can I get my order same day?',
    answer: 'Yes of course!!!',
  },
  {
    question: 'Where is your location',
    answer: 'Lagos',
  },
  {
    question: 'Do you deliver outside Lagos',
    answer: 'Depending on volume.',
  },
  {
    question: 'Is there pay on delivery',
    answer: 'No',
  },
];

export default function FAQScreen() {
  const {navigation} = useNavigationUpdate();
  const [selected, setSelected] = useState('');
  return (
    <SafeAreaView style={styles.container}>
      <SpacebetweenView
        first={
          <Pressable
            onPress={() => navigation.goBack()}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingBottom: 16,
            }}>
            <CaretLeft width={30} height={30} />
            <StyledText
              text={' Frequently Asked Questions ? '}
              size={16}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={color.black}
              lineHeight={30}
            />
          </Pressable>
        }
        second={<View />}
      />
      <FlatList
        data={data}
        renderItem={({item}) => (
          <Pressable
            onPress={() =>
              setSelected(item.question === selected ? '' : item.question)
            }
            style={{
              gap: 20,
              padding: 12,
              borderRadius: 12,
              backgroundColor: color.lightwhite,
            }}>
            <StyledText
              text={item.question}
              size={14}
              family={'Proxima Nova Alt Semibold'}
              align={'left'}
              colors={color.black}
              lineHeight={20}
              clicked={() =>
                setSelected(item.question === selected ? '' : item.question)
              }
            />
            <View
              style={{display: item.question === selected ? 'flex' : 'none'}}>
              <StyledText
                text={item.answer}
                size={12}
                lineHeight={24}
                family={'Proxima Nova Alt Regular'}
                align={'left'}
                colors={color.green}
                clicked={() =>
                  setSelected(item.question === selected ? '' : item.question)
                }
              />
            </View>
          </Pressable>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{gap: 16}}
        keyExtractor={item => item.question + ''}
        // ListEmptyComponent={
        // //   <View style={{width: width - 62, height: height / 2}}>
        // //     <LottieView
        // //       source={require('../../../assets/animations/NoData.json')}
        // //       autoPlay
        // //       loop
        // //       style={{flex: 1}}
        // //     />
        // //   </View>
        // // }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, gap: 2, backgroundColor: '#fefefe8d', padding: 16},
  img: {
    width: 80,
    height: 80,
    objectFit: 'cover',
    backgroundColor: color.white,
    borderRadius: 100,
    position: 'relative',
  },
});

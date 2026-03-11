/* eslint-disable react-native/no-inline-styles */
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import color from '../../../navigators/color';
import SpacebetweenView from '../../../components/spacebetweencomponet';
import StyledText from '../../../components/styledtext';
import useNavigationUpdate from '../../../hooks/useupdatenavigation';
import CaretLeft from '../../../assets/svg/caretwithbackground';
import { ScrollView } from 'react-native-gesture-handler';

export default function LegalScreen() {
  const { navigation } = useNavigationUpdate();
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
                text={'  Privacy Policy for Feedme'}
                size={16}
                family={'Proxima Nova Alt Semibold'}
                align={'left'}
                colors={color.black}
                lineHeight={26}
              />
            </Pressable>
          }
          second={<View />}
        />
        <View style={styles.content}>
          {/* Header */}
          <StyledText
            text="Effective Date: February 9, 2024"
            size={12}
            family="Proxima Nova Alt Semibold"
            align="left"
            colors={color.oblack || '#666666'}
            lineHeight={22}
          />

          {/* Introductory Text */}
          <View style={styles.section}>
            <StyledText
              text="Feedme values the privacy of our users and is committed to protecting your data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website, mobile application, and any other services we offer collectively. Please read this policy carefully to understand our views and practices regarding your personal data and how we will treat it."
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
          </View>

          {/* 1. Information We Collect */}
          <View style={styles.section}>
            <StyledText
              text="1. Information We Collect"
              size={14}
              family="Proxima Nova Alt Semibold"
              align="left"
              colors={color.black}
              lineHeight={26}
            />
            <StyledText
              text="a. Personal Information"
              size={12}
              family="Proxima Nova Alt Semibold"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
            <StyledText
              text={`We may collect the following types of personal information when you use our Services:\n• Account Information: Information such as your name, email address, phone number, and password.\n• Profile Information: Details you provide when creating a profile on our platform, such as a profile photo, bio, location, and other optional details.\n• Payment Information: When making purchases through our platform, we may collect billing information, such as credit card numbers and billing addresses. Payment information is processed by third-party payment processors.`}
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
            <StyledText
              text="b. Usage Information"
              size={12}
              family="Proxima Nova Alt Semibold"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
            <StyledText
              text={`We may collect information about your interactions with our Services, including:\n• Device Information: Information about the devices you use to access our Services, including the IP address, browser type, and operating system.\n• Log Data: Information about your interactions, such as the time, date, and duration of your visit, the pages viewed, and other usage statistics.\n• Cookies and Similar Technologies: We use cookies and similar tracking technologies to track activity on our Services and hold certain information. You can set your browser to refuse all cookies or to indicate when a cookie is being sent.`}
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
          </View>

          {/* 2. How We Use Your Information */}
          <View style={styles.section}>
            <StyledText
              text="2. How We Use Your Information"
              size={14}
              family="Proxima Nova Alt Semibold"
              align="left"
              colors={color.black}
              lineHeight={20}
            />
            <StyledText
              text={`We may use the information we collect for various purposes, including:\n• To provide, operate, and maintain our Services.\n• To personalize and improve your experience with our Services.\n• To process transactions and manage billing and payments.\n• To communicate with you regarding your account, transactions, or other administrative matters.\n• To send you promotional information, such as newsletters, if you have opted to receive them.\n• To monitor and analyze trends, usage, and activities in connection with our Services to improve and enhance our offerings.\n• To ensure the security and integrity of our platform.`}
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
          </View>

          {/* 3. How We Share Your Information */}
          <View style={styles.section}>
            <StyledText
              text="3. How We Share Your Information"
              size={14}
              family="Proxima Nova Alt Semibold"
              align="left"
              colors={color.black}
              lineHeight={20}
            />
            <StyledText
              text={`We may share your personal data with third parties in the following cases:\n• Service Providers: We work with third-party service providers to facilitate our Services, including payment processing, hosting, analytics, and customer support.\n• Business Transfers: If we are involved in a merger, acquisition, or asset sale, your information may be transferred as part of that transaction.\n• Legal Requirements: We may disclose your information if required by law or in response to valid legal requests, such as subpoenas or court orders.\n• With Your Consent: We may share information with third parties when you explicitly allow or request us to do so.`}
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
          </View>

          {/* 4. Security of Your Information */}
          <View style={styles.section}>
            <StyledText
              text="4. Security of Your Information"
              size={14}
              family="Proxima Nova Alt Semibold"
              align="left"
              colors={color.black}
              lineHeight={20}
            />
            <StyledText
              text="We take reasonable measures to help protect personal information from unauthorized access, use, or disclosure. However, please understand that no security system is completely foolproof. While we strive to protect your data, we cannot guarantee its absolute security."
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
          </View>

          {/* 5. Your Privacy Rights and Choices */}
          <View style={styles.section}>
            <StyledText
              text="5. Your Privacy Rights and Choices"
              size={14}
              family="Proxima Nova Alt Semibold"
              align="left"
              colors={color.black}
              lineHeight={20}
            />
            <StyledText
              text={`Depending on your jurisdiction, you may have the following rights concerning your personal information:\n• Access: You have the right säto access the information we hold about you.\n• Correction: You can request corrections to any inaccurate or incomplete personal data we hold.\n• Deletion: You may request that we delete your personal information, subject to legal obligations.\n• Opt-Out of Marketing Communications: You can opt out of receiving promotional emails by following the unsubscribe instructions in those emails.\nTo exercise any of these rights, please contact us at 
              `}
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
            <Pressable
              onPress={() => console.log('Email seedspikelimited@gmail.com')}
            >
              <StyledText
                text="seedspikelimited@gmail.com"
                size={12}
                family="Proxima Nova Alt Semibold"
                align="left"
                colors={color.blue || '#007AFF'}
                lineHeight={22}
                decoration="underline"
              />
            </Pressable>
          </View>

          {/* 6. Data Retention */}
          <View style={styles.section}>
            <StyledText
              text="6. Data Retention"
              size={14}
              family="Proxima Nova Alt Semibold"
              align="left"
              colors={color.black}
              lineHeight={20}
            />
            <StyledText
              text="We retain personal information only as long as necessary to fulfill the purposes for which it was collected or as required by law. After this period, your personal information will be securely deleted or anonymized."
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
          </View>

          {/* 7. Third-Party Links */}
          <View style={styles.section}>
            <StyledText
              text="7. Third-Party Links"
              size={14}
              family="Proxima Nova Alt Semibold"
              align="left"
              colors={color.black}
              lineHeight={20}
            />
            <StyledText
              text="Our Services may contain links to other websites that we do not operate. This Privacy Policy does not apply to third-party websites. We recommend reviewing the privacy policies of any third-party sites you visit."
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
          </View>

          {/* 8. Children’s Privacy */}
          <View style={styles.section}>
            <StyledText
              text="8. Children’s Privacy"
              size={14}
              family="Proxima Nova Alt Semibold"
              align="left"
              colors={color.black}
              lineHeight={20}
            />
            <StyledText
              text="Our Services are not intended for use by children under the age of 13, and we do not knowingly collect personal information from children under 13. If we become aware of any such data, we will take steps to delete it."
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
          </View>

          {/* 9. Changes to This Privacy Policy */}
          <View style={styles.section}>
            <StyledText
              text="9. Changes to This Privacy Policy"
              size={14}
              family="Proxima Nova Alt Semibold"
              align="left"
              colors={color.black}
              lineHeight={20}
            />
            <StyledText
              text="We may update this Privacy Policy from time to time. If we make material changes, we will notify you by email or by posting a notice on our Services. Your continued use of our Services after any changes to this Privacy Policy will constitute your acknowledgment and acceptance of those changes."
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
          </View>

          {/* 10. Contact Us */}
          <View style={styles.section}>
            <StyledText
              text="10. Contact Us"
              size={14}
              family="Proxima Nova Alt Semibold"
              align="left"
              colors={color.black}
              lineHeight={20}
            />
            <StyledText
              text="If you have questions about this Privacy Policy or wish to exercise your rights, please contact us at:"
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
            <Pressable
              onPress={() => console.log('Email seedspikelimited@gmail.com')}
            >
              <StyledText
                text="Email: seedspikelimited@gmail.com"
                size={12}
                family="Proxima Nova Alt Semibold"
                align="left"
                colors={color.blue || '#007AFF'}
                lineHeight={22}
                decoration="underline"
              />
            </Pressable>
            <StyledText
              text="Contact: +234 (0) 904 444 4214"
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
            <StyledText
              text="Lagos: No 38, Duro Oyedoyin, Surulere, Lagos."
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
            <StyledText
              text="Ibadan: No 10, Idera Estate, Elega, Akobo, Ibadan."
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
            <StyledText
              text="Abuja: Millennium Building, Opposite NNPC towers, Plot 251, Herbert Macauley way, Central Area, Abuja."
              size={12}
              family="Proxima Nova Alt Regular"
              align="left"
              colors={color.black}
              lineHeight={22}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, gap: 2, backgroundColor: '#fefefe8d', padding: 16 },
  img: {
    width: 80,
    height: 80,
    objectFit: 'cover',
    backgroundColor: color.white,
    borderRadius: 100,
    position: 'relative',
  },
  content: {
    flex: 1,
    // width: width - 32,
    gap: 10,
    alignSelf: 'center',
  },
  section: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: color.lightwhite || '#f9f9f9',
    borderRadius: 12,
    gap: 10,
  },
});

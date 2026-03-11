import {Image, StyleSheet, View} from 'react-native';
import {Banners} from '../../../../interface/application/home';
import {useState, useEffect} from 'react';
import color from '../../../../navigators/color';

export default function Banner({banner}: {banner: Banners[]}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Only set up interval if there are banners
    if (banner.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex(prevIndex => (prevIndex + 1) % banner.length);
      }, 5000); // 30 seconds

      // Cleanup interval on component unmount
      return () => clearInterval(interval);
    }
  }, [banner]);

  const currentBanner = banner[currentIndex] || ({} as Banners);

  if (banner.length === 0) {
    return <View style={styles.container} />;
  }

  return (
    <Image
      source={{uri: currentBanner.image_url + ''}}
      resizeMode="cover"
      style={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 12,
    height: 150,
    overflow: 'hidden',
    backgroundColor: color.lightwhite,
  },
});

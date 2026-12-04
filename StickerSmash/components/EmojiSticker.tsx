import { StyleSheet } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

type Props = {
  emoji: string;
};

export default function EmojiSticker({ emoji }: Props) {
  const scaleImage = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onStart(() => {
      if (scaleImage.value !== 1) {
        scaleImage.value = 1;
      } else {
        scaleImage.value = withSpring(2);
      }
    });

  const pan = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    });

  const composed = Gesture.Simultaneous(doubleTap, pan);

  const imageStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scaleImage.value },
    ],
  }));

  return (
    <GestureDetector gesture={composed}>
      <Animated.Text style={[styles.emoji, imageStyle]}>
        {emoji}
      </Animated.Text>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  emoji: {
    fontSize: 80,
  },
});
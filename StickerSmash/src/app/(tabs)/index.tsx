import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import { Asset } from 'expo-media-library';
import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { captureRef } from 'react-native-view-shot';

import Button from '../../../components/Button';
import CircleButton from '../../../components/CircleButton';
import EmojiPicker from '../../../components/EmojiPicker';
import EmojiSticker from '../../../components/EmojiSticker';
import IconButton from '../../../components/IconButton';
import ImageViewer from '../../../components/ImageViewer';

const PlaceholderImage = require('../../../assets/images/background-image.png');

const emojis = ['😀', '😂', '😍', '🥳', '😎', '😭', '🤔', '🔥', '👻', '🎉'];

export default function Index() {
  const [selectedImage, setSelectedImage] = useState<string | undefined>(undefined);
  const [showAppOptions, setShowAppOptions] = useState<boolean>(false);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null);

  const imageRef = useRef<ComponentRef<typeof View>>(null);
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions({
    granularPermissions: ['photo'],
  });

  useEffect(() => {
    if (permissionResponse && permissionResponse.status !== 'granted') {
      requestPermission();
    }
  }, [permissionResponse, requestPermission]);

  const pickImageAsync = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0].uri);
      setShowAppOptions(true);
    } else {
      alert('You did not select any image.');
    }
  };

  const onReset = () => {
    setShowAppOptions(false);
    setSelectedImage(undefined);
    setSelectedEmoji(null);
  };

  const onAddSticker = () => {
    setIsModalVisible(true);
  };

  const onModalClose = () => {
    setIsModalVisible(false);
  };

  const onSaveImageAsync = async () => {
    try {
      const localUri = await captureRef(imageRef, {
        height: 440,
        quality: 1,
      });
  
      await Asset.create(localUri);
  
      if (localUri) {
        alert('Saved!');
      }
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <View ref={imageRef} collapsable={false} style={styles.imageWrapper}>
          <ImageViewer imgSource={PlaceholderImage} selectedImage={selectedImage} />
          {selectedEmoji && (
            <View style={styles.stickerContainer}>
              <EmojiSticker emoji={selectedEmoji} />
            </View>
          )}
        </View>
      </View>

      <View style={styles.footerContainer}>
        {showAppOptions ? (
          <View style={styles.optionsContainer}>
            <View style={styles.optionsRow}>
              <IconButton icon="refresh" label="Reset" onPress={onReset} />
              <CircleButton onPress={onAddSticker} />
              <IconButton icon="save-alt" label="Save" onPress={onSaveImageAsync} />
            </View>
          </View>
        ) : (
          <>
            <Button theme="primary" label="Choose a photo" onPress={pickImageAsync} />
            <Button label="Use this photo" onPress={() => setShowAppOptions(true)} />
          </>
        )}
      </View>

      <EmojiPicker isVisible={isModalVisible} onClose={onModalClose}>
        <FlatList
          data={emojis}
          renderItem={({ item }) => (
            <Text
              style={styles.emojiItem}
              onPress={() => {
                setSelectedEmoji(item);
                setIsModalVisible(false);
              }}
            >
              {item}
            </Text>
          )}
          keyExtractor={(item) => item}
          numColumns={5}
          contentContainerStyle={styles.emojiList}
        />
      </EmojiPicker>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
  },
  imageContainer: {
    flex: 1,
    paddingTop: 68,
  },
  imageWrapper: {
    flex: 1,
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: 'center',
  },
  optionsContainer: {
    position: 'absolute',
    bottom: 40,
  },
  optionsRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  emojiList: {
    padding: 20,
    alignItems: 'center',
  },
  emojiItem: {
    fontSize: 40,
    padding: 10,
  },
  stickerContainer: {
    position: 'absolute',
    top: 150,
    alignSelf: 'center',
  },
});
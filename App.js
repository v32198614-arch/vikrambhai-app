
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  ActivityIndicator,
  Alert,
  Linking,
} from 'react-native';

const API_BASE_URL =
  'https://plain-wind-6462vikrambhai-video-api.v32198614.workers.dev';

const wait = (ms) =>
  new Promise(resolve => setTimeout(resolve, ms));

export default function App() {
  const [idea, setIdea] = useState('');
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');

  const generateVideo = async () => {
    if (!idea.trim()) {
      Alert.alert('Enter Prompt', 'Please describe your video idea.');
      return;
    }

    setLoading(true);
    setVideoUrl('');

    try {
      // Start video generation
      const response = await fetch(
        `${API_BASE_URL}/api/videos`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            prompt: idea.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.videoId) {
        throw new Error(
          data.message || 'Video generation could not start.'
        );
      }

      const videoId = data.videoId;

      // Check video generation status
      for (let i = 0; i < 60; i++) {
        await wait(5000);

        const statusResponse = await fetch(
          `${API_BASE_URL}/api/videos/${encodeURIComponent(videoId)}`
        );

        const statusData = await statusResponse.json();

        if (!statusResponse.ok) {
          throw new Error(
            statusData.message || 'Status check failed.'
          );
        }

        if (
          statusData.status === 'completed' &&
          statusData.videoUrl
        ) {
          setVideoUrl(statusData.videoUrl);
          Alert.alert('Success', 'Your video is ready!');
          return;
        }

        if (statusData.status === 'failed') {
          throw new Error(
            statusData.message || 'Video generation failed.'
          );
        }
      }

      Alert.alert(
        'Still Processing',
        'Your video is taking longer. Please try again later.'
      );

    } catch (error) {
      Alert.alert('Error', error.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const openVideo = async () => {
    if (videoUrl) {
      try {
        await Linking.openURL(videoUrl);
      } catch {
        Alert.alert('Error', 'Unable to open video.');
      }
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#080B18" />

      <ScrollView contentContainerStyle={styles.content}>

        <Text style={styles.logo}>🎬</Text>

        <Text style={styles.title}>AI VIDEO MAKER</Text>

        <Text style={styles.subtitle}>
          Create Amazing Videos With AI
        </Text>

        <Text style={styles.label}>
          Describe Your Video Idea
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Describe your video idea..."
          placeholderTextColor="#888"
          multiline
          value={idea}
          onChangeText={setIdea}
        />

        <TouchableOpacity
          style={[
            styles.button,
            loading && styles.disabledButton,
          ]}
          onPress={generateVideo}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>
              ✨ Generate Video
            </Text>
          )}
        </TouchableOpacity>

        {loading && (
          <Text style={styles.loadingText}>
            Your AI video is being created...
            Please wait.
          </Text>
        )}

        {videoUrl !== '' && (
          <TouchableOpacity
            style={styles.videoButton}
            onPress={openVideo}
          >
            <Text style={styles.buttonText}>
              ▶ Open Your Video
            </Text>
          </TouchableOpacity>
        )}

        <Text style={styles.footer}>
          Powered by AI Video Maker
        </Text>

        <Text style={styles.brand}>
          VS PATEL
        </Text>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080B18',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  logo: {
    fontSize: 65,
    textAlign: 'center',
    marginBottom: 15,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: '#AAB2D5',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 45,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#171D32',
    borderColor: '#39456B',
    borderWidth: 1,
    borderRadius: 14,
    padding: 18,
    color: '#FFFFFF',
    minHeight: 130,
    textAlignVertical: 'top',
    fontSize: 16,
  },
  button: {
    backgroundColor: '#6655F5',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 25,
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  loadingText: {
    color: '#B9B9FF',
    textAlign: 'center',
    marginTop: 20,
  },
  videoButton: {
    backgroundColor: '#159B69',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  footer: {
    color: '#8D96B5',
    textAlign: 'center',
    marginTop: 65,
  },
  brand: {
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 10,
    fontWeight: 'bold',
    letterSpacing: 3,
  },
});

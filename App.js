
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

const API_BASE_URL = 'YOUR_BACKEND_URL';

export default function App() {
  const [idea, setIdea] = useState('');
  const [loading, setLoading] = useState(false);
  const [videos, setVideos] = useState([]);

  const generateVideo = async () => {
    if (!idea.trim()) {
      Alert.alert('Enter Your Idea', 'Please write your video idea first.');
      return;
    }

    if (API_BASE_URL === 'YOUR_BACKEND_URL') {
      Alert.alert(
        'Backend Not Connected',
        'Please connect your secure AI video backend first.'
      );
      return;
    }

    setLoading(true);

    try {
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

      if (!response.ok) {
        throw new Error(data.message || 'Video generation failed');
      }

      if (!data.videoUrl) {
        throw new Error(
          'Backend did not return a video URL.'
        );
      }

      const newVideo = {
        id: Date.now().toString(),
        prompt: idea.trim(),
        videoUrl: data.videoUrl,
      };

      setVideos(previous => [newVideo, ...previous]);
      setIdea('');

      Alert.alert(
        'Success',
        'Your video has been generated successfully!'
      );

    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const openVideo = async (url) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      Alert.alert('Error', 'Unable to open video.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#101020"
      />

      <Text style={styles.logo}>
        🎬 AI VIDEO MAKER
      </Text>

      <Text style={styles.subtitle}>
        Create Amazing Videos With AI
      </Text>

      <View style={styles.card}>
        <Text style={styles.heading}>
          Create Your Video
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Describe your video idea..."
          placeholderTextColor="#999"
          value={idea}
          onChangeText={setIdea}
          multiline
          editable={!loading}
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
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.buttonText}>
              ✨ Generate Video
            </Text>
          )}
        </TouchableOpacity>

        {loading && (
          <Text style={styles.loadingText}>
            Generating your video...
          </Text>
        )}
      </View>

      <Text style={styles.sectionTitle}>
        My Videos
      </Text>

      {videos.length === 0 ? (
        <View style={styles.videoBox}>
          <Text style={styles.videoIcon}>🎥</Text>
          <Text style={styles.videoText}>
            Your videos will appear here.
          </Text>
        </View>
      ) : (
        videos.map(video => (
          <View key={video.id} style={styles.videoBox}>
            <Text style={styles.videoText}>
              {video.prompt}
            </Text>

            <TouchableOpacity
              style={styles.openButton}
              onPress={() => openVideo(video.videoUrl)}
            >
              <Text style={styles.buttonText}>
                ▶ Open Video
              </Text>
            </TouchableOpacity>
          </View>
        ))
      )}

      <Text style={styles.footer}>
        Powered by AI Video Maker
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101020',
    padding: 20,
  },
  logo: {
    color: '#ffffff',
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 55,
  },
  subtitle: {
    color: '#aaaacc',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 35,
  },
  card: {
    backgroundColor: '#252540',
    padding: 20,
    borderRadius: 18,
  },
  heading: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#17172c',
    color: '#ffffff',
    padding: 16,
    borderRadius: 12,
    minHeight: 110,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#7357ff',
    padding: 17,
    borderRadius: 12,
    marginTop: 20,
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  loadingText: {
    color: '#ffffff',
    textAlign: 'center',
    marginTop: 15,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 35,
  },
  videoBox: {
    backgroundColor: '#252540',
    padding: 25,
    borderRadius: 15,
    marginTop: 15,
    alignItems: 'center',
  },
  videoIcon: {
    fontSize: 40,
  },
  videoText: {
    color: '#ffffff',
    marginTop: 12,
    textAlign: 'center',
  },
  openButton: {
    backgroundColor: '#7357ff',
    padding: 13,
    borderRadius: 10,
    marginTop: 15,
  },
  footer: {
    color: '#777799',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 30,
  },
});

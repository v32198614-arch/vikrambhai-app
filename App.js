import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Alert,
} from 'react-native';

export default function App() {
  const [idea, setIdea] = useState('');

  const generateVideo = () => {
    if (!idea.trim()) {
      Alert.alert('Enter Your Idea', 'Please write your video idea first.');
      return;
    }

    Alert.alert(
      'Coming Soon',
      'AI video generation will be connected soon!'
    );
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#101020" />

      <Text style={styles.logo}>🎬 AI VIDEO MAKER</Text>

      <Text style={styles.subtitle}>
        Create Amazing Videos With AI
      </Text>

      <View style={styles.card}>
        <Text style={styles.heading}>Create Your Video</Text>

        <TextInput
          style={styles.input}
          placeholder="Describe your video idea..."
          placeholderTextColor="#999"
          value={idea}
          onChangeText={setIdea}
          multiline
        />

        <TouchableOpacity
          style={styles.button}
          onPress={generateVideo}
        >
          <Text style={styles.buttonText}>
            ✨ Generate Video
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>My Videos</Text>

      <View style={styles.videoBox}>
        <Text style={styles.videoIcon}>🎥</Text>
        <Text style={styles.videoText}>
          Your videos will appear here.
        </Text>
      </View>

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
  buttonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 35,
  },
  videoBox: {
    backgroundColor: '#252540',
    padding: 35,
    borderRadius: 15,
    marginTop: 15,
    alignItems: 'center',
  },
  videoIcon: {
    fontSize: 40,
  },
  videoText: {
    color: '#aaaacc',
    marginTop: 12,
  },
  footer: {
    color: '#777799',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 30,
  },
});

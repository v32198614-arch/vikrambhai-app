
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.logo}>🎬 AI VIDEO MAKER</Text>
        <Text style={styles.heading}>Create Amazing Videos</Text>
        <Text style={styles.subtitle}>
          Turn your ideas into beautiful AI videos
        </Text>

        <TouchableOpacity style={styles.mainButton}>
          <Text style={styles.buttonText}>＋ Create New Video</Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Create Your Video</Text>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardIcon}>✍️</Text>
          <View>
            <Text style={styles.cardTitle}>Text to Video</Text>
            <Text style={styles.cardSubtitle}>
              Create videos from your text
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardIcon}>🖼️</Text>
          <View>
            <Text style={styles.cardTitle}>Photo to Video</Text>
            <Text style={styles.cardSubtitle}>
              Turn photos into moving videos
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardIcon}>🎵</Text>
          <View>
            <Text style={styles.cardTitle}>Music & Audio</Text>
            <Text style={styles.cardSubtitle}>
              Add music to your videos
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardIcon}>📁</Text>
          <View>
            <Text style={styles.cardTitle}>My Videos</Text>
            <Text style={styles.cardSubtitle}>
              View your created videos
            </Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.footer}>Made with AI Video Maker ❤️</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101020',
  },
  content: {
    padding: 22,
    paddingTop: 55,
  },
  logo: {
    color: '#A78BFA',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 28,
  },
  subtitle: {
    color: '#AAAAAA',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 28,
  },
  mainButton: {
    backgroundColor: '#7C3AED',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 32,
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#202039',
    padding: 20,
    borderRadius: 15,
    marginBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardIcon: {
    fontSize: 30,
    marginRight: 18,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
  cardSubtitle: {
    color: '#AAAAAA',
    marginTop: 5,
  },
  footer: {
    color: '#888888',
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 20,
  },
});

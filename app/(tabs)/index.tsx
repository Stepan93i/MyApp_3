import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://cdn.dealeraccelerate.com/rkm/1/6748/449396/790x1024/1969-chevrolet-camaro' }}
        style={styles.avatar}
      />
      <Text style={styles.name}>Степан</Text>
      <Text style={styles.bio}>React Native разработчик </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/users')}
      >
        <Text style={styles.buttonText}>Перейти к пользователям</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', padding: 16 },
  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 16 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  bio: { fontSize: 16, color: '#666', marginTop: 8, marginBottom: 20 },
  button: { backgroundColor: '#185FA5', paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

     
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

const users = [
  { id: 1, name: 'Иван', bio: 'Любит программировать', about: 'Опытный разработчик, увлекается AI.' },
  { id: 2, name: 'Мария', bio: 'Фанат React Native', about: 'Делает красивые UI и любит дизайн.' },
  { id: 3, name: 'Степан', bio: 'Учится мобильной разработке', about: 'Стремится стать senior dev .' },
];

export default function UserDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return <Text style={styles.error}>Пользователь не найден</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.bio}>{user.bio}</Text>
      <Text style={styles.about}>{user.about}</Text>

      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>⬅ Назад к списку</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  name: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  bio: { fontSize: 16, color: '#666', marginBottom: 12 },
  about: { fontSize: 16, lineHeight: 22, marginBottom: 20 },
  error: { fontSize: 18, color: 'red', textAlign: 'center', marginTop: 20 },
  button: {
    backgroundColor: '#185FA5',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
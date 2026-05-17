import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { patchUserName } from '../api/users'; 

const users = [
  { id: 1, name: 'Иван', bio: 'Любит программировать', about: 'Опытный разработчик, увлекается AI.' },
  { id: 2, name: 'Мария', bio: 'Фанат React Native', about: 'Делает красивые UI и любит дизайн.' },
  { id: 3, name: 'Степан', bio: 'Учится мобильной разработке', about: 'Стремится стать senior dev .' },
  { id: 4, name: 'Алексей', bio: 'Backend инженер', about: 'Специалист по Django и PostgreSQL.' },
  { id: 5, name: 'Ольга', bio: 'UI/UX дизайнер', about: 'Создаёт современные интерфейсы и прототипы.' },
  { id: 6, name: 'Дмитрий', bio: 'DevOps инженер', about: 'Автоматизирует CI/CD и следит за инфраструктурой.' },
  { id: 7, name: 'Екатерина', bio: 'QA инженер', about: 'Тестирует мобильные приложения и пишет автотесты.' },
  { id: 8, name: 'Сергей', bio: 'Data Scientist', about: 'Работает с ML‑моделями и анализом данных.' },
  { id: 9, name: 'Анна', bio: 'Project Manager', about: 'Организует процессы и управляет командой.' },
  { id: 10, name: 'Владимир', bio: 'Fullstack разработчик', about: 'Пишет и фронт, и бэк, любит TypeScript.' },
];

export default function UserDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return <Text style={styles.error}>Пользователь не найден</Text>;
  }

  async function handleEditName() {
    try {
      const updated = await patchUserName(user.id, "Новое имя");
      console.log("PATCH response:", updated);
      Alert.alert("PATCH запрос", `Имя пользователя #${user.id} отправлено на редактирование`);
    } catch (e) {
      Alert.alert("Ошибка", "Не удалось выполнить PATCH запрос");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.bio}>{user.bio}</Text>
      <Text style={styles.about}>{user.about}</Text>

      {/* Кнопка PATCH */}
      <TouchableOpacity style={styles.button} onPress={handleEditName}>
        <Text style={styles.buttonText}> Редактировать имя</Text>
      </TouchableOpacity>

      {/* Кнопка Назад */}
      <TouchableOpacity style={[styles.button, { backgroundColor: '#999', marginTop: 10 }]} onPress={() => router.back()}>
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
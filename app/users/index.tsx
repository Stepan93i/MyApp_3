import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

const users = [
  { id: 1, name: 'Иван', bio: 'Любит программировать' },
  { id: 2, name: 'Мария', bio: 'Фанат React Native' },
  { id: 3, name: 'Степан', bio: 'Учится мобильной разработке' },
];

export default function UsersScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}> Список пользователей</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({ pathname: '/users/[id]', params: { id: item.id } })
            }
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.bio}>{item.bio}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  card: { padding: 12, marginBottom: 12, backgroundColor: '#f9f9f9', borderRadius: 8 },
  name: { fontSize: 18, fontWeight: '600' },
  bio: { fontSize: 14, color: '#666' },
});
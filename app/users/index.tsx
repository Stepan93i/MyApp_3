import { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { getUsers, patchUserName } from "../api/users";

type User = { id: number; name: string; email: string };

export default function UsersScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      setLoading(true);
      setError(null);
      const data = await getUsers();
      setUsers(data);
    } catch (e) {
      setError("Не удалось загрузить пользователей");
    } finally {
      setLoading(false);
    }
  }

  async function handleEditName(id: number) {
    try {
      const updated = await patchUserName(id, "Новое имя");
      console.log("PATCH response:", updated);
      alert(`Отправлен PATCH запрос для пользователя #${id}`);
    } catch (e) {
      alert("Ошибка при PATCH запросе");
    }
  }

  if (loading) return <ActivityIndicator size="large" />;
  if (error) return <Text>{error}</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Список пользователей</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity
              onPress={() => router.push({ pathname: "/users/[id]", params: { id: item.id } })}
            >
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.email}>{item.email}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.editButton} onPress={() => handleEditName(item.id)}>
              <Text style={styles.editText}>Редактировать имя</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },
  card: { padding: 12, marginBottom: 12, backgroundColor: "#f9f9f9", borderRadius: 8 },
  name: { fontSize: 18, fontWeight: "600" },
  email: { fontSize: 14, color: "#666" },
  editButton: { marginTop: 8, backgroundColor: "#185FA5", padding: 8, borderRadius: 6 },
  editText: { color: "#fff", fontWeight: "600" },
});
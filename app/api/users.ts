import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export async function getUsers() {
  const response = await api.get("/users");
  return response.data;
}

export async function patchUserName(id: number, newName: string) {
  const response = await api.patch(`/users/${id}`, { name: newName });
  return response.data;
}
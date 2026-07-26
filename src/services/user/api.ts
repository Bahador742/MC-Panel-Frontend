import api from "../../axios";
import type { AddUserDTo, EditUserDTo } from "../../type & schema/schema/user";

const prefix = "/users";

export function getUsers() {
  return api.get(`${prefix}/get-users`);
}

export function addUser(data: AddUserDTo) {
  return api.post(`${prefix}/add-user`, data);
}

export function editUser(data: EditUserDTo) {
  return api.put(`${prefix}/edit-user`, data);
}

export function delUser(id: number) {
  return api.delete(`${prefix}/del-user?id=${id}`);
}

import api from "../../axios";

const prefix = "/minecraft";

export function changeServerIp(serverip: string) {
  return api.post(`${prefix}/change-serverip`, { serverip });
}

export function changeStartScript(serverip: string) {
  return api.post(`${prefix}/change-start-script`, { serverip });
}

export function start() {
  return api.post(`${prefix}/start`);
}

export function stop() {
  return api.post(`${prefix}/stop`);
}

export function restart() {
  return api.post(`${prefix}/restart`);
}

export function kill() {
  return api.post(`${prefix}/kill`);
}

export function getServerIP() {
  return api.get(`${prefix}/get-serverip`);
}

export function getStartScript() {
  return api.get(`${prefix}/get-start-script`);
}

export function command(cmd: string) {
  return api.post(`${prefix}/command`, { cmd });
}

export function getQuickActions(userId:number){
  return api.get(`${prefix}/get-quick-actions?userId=${userId}`)
}

export function addQuickAction(data: {
  name: string;
  command: string;
  userId: number;
}) {
  return api.post(`${prefix}/add-quick-action`, data);
}

export function delQuickAction(id: number) {
  return api.delete(`${prefix}/delete-quick-action?id=${id}`);
}

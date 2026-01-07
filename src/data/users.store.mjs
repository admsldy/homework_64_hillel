
export const users = [];

export function findUserByEmail(email) {
  return users.find(user => String(user.email) === String(email));
}

export function findUserById(id) {
  return users.find(user => user.id === id);
}

export function addUser(user) {
  users.push(user);
  return user;
}

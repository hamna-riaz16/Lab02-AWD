// Define an array of 5 user objects
let users = [
  { id: 1, username: 'user1', postsCount: 10, isOnline: true },
  { id: 2, username: 'user2', postsCount: 5, isOnline: false },
  { id: 3, username: 'user3', postsCount: 20, isOnline: true },
  { id: 4, username: 'user4', postsCount: 0, isOnline: false },
  { id: 5, username: 'user5', postsCount: 15, isOnline: true }
];

// Filter to get only online users
const onlineUsers = users.filter(user => user.isOnline);

// Map to format strings using destructuring
const formattedUsers = onlineUsers.map(({ username, postsCount }) => `User ${username} has ${postsCount} posts.`);

// Log the formatted users for display
console.log(formattedUsers);

// Async function to add a guest user after 1 second
async function addGuestUser() {
  await new Promise(resolve => setTimeout(resolve, 1000));
  const guestUser = { id: 6, username: 'Guest User', postsCount: 0, isOnline: false };
  users = [...users, guestUser];
}

// Call the function and log the total number of users
(async () => {
  await addGuestUser();
  console.log(users.length ?? 0);
})();

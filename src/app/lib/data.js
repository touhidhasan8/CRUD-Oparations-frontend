export const usersData = async () => {
  const res = await fetch("http://localhost:5000/users");
  return res.json();
};

export const userDetailsData = async (id) => {
  const res = await fetch(`http://localhost:5000/users/${id}`);
  return res.json();
};

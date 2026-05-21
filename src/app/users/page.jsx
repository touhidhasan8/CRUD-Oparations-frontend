import UserList from "../Components/UserList";
import { usersData } from "../lib/data";

const UsersPage = async () => {
  const users = await usersData();
  console.log(users);

  return (
    <div>
      <h1 className="text-center mt-5 text-3xl font-bold">
        Users Are Here {users.length}
      </h1>
      <UserList users={users} />
    </div>
  );
};

export default UsersPage;

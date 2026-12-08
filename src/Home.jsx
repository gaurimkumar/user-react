import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";

import {
  getAllUsers,
  addUser,
  deleteUser,
} from "./services/allAPI";

const Home = () => {
  const [users, setUsers] = useState([]);

  const [input, setInput] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const [editId, setEditId] = useState(null);

  const getUsers = async () => {
    try {
      let apiResponse = await getAllUsers();

      if (apiResponse.status === 200) {
        setUsers(apiResponse.data.data);
      }
    } catch (error) {
      console.log(error);
      toast.error("Error fetching users");
    }
  };

  useEffect(() => {
    getUsers();
  }, []);
 
const handleSubmit = async () => {
  try {
    let reqBody = {
      fname: input.firstName,
      lname: input.lastName,
      email: input.email,
    };

    let apiResponse = await addUser(reqBody);

    if (apiResponse.status === 201) {
      let newUser = { ...reqBody,id: apiResponse.data.id,
        avatar:
          "https://img.magnific.com/free-vector/user-blue-gradient_78370-4692.jpg?semt=ais_hybrid&w=740&q=80",
      };

      setUsers([...users, newUser]);

      toast.success("User added successfully");
    }

    setInput({
      firstName: "",
      lastName: "",
      email: "",
    });

  } catch (error) {
    console.log(error);
    toast.error("Something went wrong");
  }
};


  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await deleteUser(id);

      if (apiResponse.status === 204) {
        toast.success("User deleted successfully");

        let filteredUsers = users.filter((user) => {
          return user.id !== id;
        });

        setUsers(filteredUsers);
      }
    } catch (error) {
      console.log(error);
      toast.error("Error deleting user");
    }
  };

  return (
    <div className=" bg-gray-100 p-5">
      <h1 className="mb-6 text-center text-2xl font-bold">User Management</h1>

      <div className="mx-auto mb-8 w-100 rounded-lg bg-white p-5 ">
        <h2 className="mb-4 text-center text-xl font-semibold">
          {editId ? "Update User" : "Add User"}
        </h2>

        <div className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="First Name"
            value={input.firstName}
            onChange={(e) =>
              setInput({
                ...input,
                firstName: e.target.value,
              })
            }
            className="w-full rounded border border-gray-300 p-2"
          />

          <input
            type="text"
            placeholder="Last Name"
            value={input.lastName}
            onChange={(e) =>
              setInput({
                ...input,
                lastName: e.target.value,
              })
            }
            className="w-full rounded border border-gray-300 p-2"
          />

          <input
            type="email"
            placeholder="Email"
            value={input.email}
            onChange={(e) =>
              setInput({
                ...input,
                email: e.target.value,
              })
            }
            className="w-full rounded border border-gray-300 p-2"
          />

          <button
            onClick={handleSubmit}
            className="rounded bg-green-600 p-2 text-white"
          >
            {editId ? "Update User" : "Add User"}
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-md">
        <h2 className="mb-4 text-xl font-semibold">All Users</h2>

        <div className="flex flex-col gap-4">
          {users.map((user) => (
            <div key={user.id} className="rounded-lg bg-white p-5 ">
              <div className="flex items-center gap-4">
                <img
                  src={user.avatar}
                  className="h-16 w-16 rounded-full "
                  alt="user"
                />

                <div>
                  <h3 className="font-semibold">
                    {user.fname} {user.lname}
                  </h3>

                  <p className="text-sm text-gray-600">{user.email}</p>

                  <p className="text-sm text-gray-500">ID: {user.id}</p>
                </div>
              </div>

              <div className="mt-4 flex gap-3">
                <button
                
                  className="rounded bg-orange-500 px-4 py-2 text-sm text-white"
                >
                  Edit
                </button>

                <button
                  onClick={() => onDeleteClick(user.id)}
                  className="rounded bg-red-500 px-4 py-2 text-sm text-white"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;

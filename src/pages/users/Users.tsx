import { GridColDef } from "@mui/x-data-grid";
import DataTable from "../../components/dataTable/DataTable";
import Add from "../../components/add/Add";
import "./Users.scss";
import { useState } from "react";
import { userRows } from "../../data";

const columns: GridColDef[] = [
  { field: "id", headerName: "ID", width: 90 },
  {
    field: "img",
    headerName: "Avatar",
    width: 100,
    renderCell: (params) => (
      <img src={params.row.img || "/noavatar.png"} alt="" />
    ),
  },
  { field: "firstName", headerName: "First Name", width: 150 },
  { field: "lastName", headerName: "Last Name", width: 150 },
  { field: "email", headerName: "Email", width: 200 },
  { field: "phone", headerName: "Phone", width: 200 },
  { field: "createdAt", headerName: "Created At", width: 200 },
  { field: "verified", headerName: "Verified", width: 150, type: "boolean" },
];

interface User {
  id: number;
  img?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  createdAt?: string;
  verified?: boolean;
}

const Users = () => {
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState<User[]>(userRows);

  const handleAddUser = (newUser: Omit<User, "id" | "img">) => {
    const newRow: User = {
      id: Date.now(),
      img: "",
      ...newUser,
    };
    setRows((prev) => [...prev, newRow]);
  };

  const handleDelete = (id: number) => {
    setRows((prev) => prev.filter((row) => row.id !== id));
  };

  return (
    <div className="users">
      <div className="info">
        <h1>Users</h1>
        <button onClick={() => setOpen(true)}>Add New User</button>
      </div>

      <DataTable
        slug="users"
        columns={columns}
        rows={rows}
        onDelete={handleDelete}
      />

      {open && (
        <Add
          slug="user"
          columns={columns}
          setOpen={setOpen}
          onAddUser={handleAddUser}
        />
      )}
    </div>
  );
};

export default Users;

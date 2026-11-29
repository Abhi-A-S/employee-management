const React = require("react");
const { useState } = React;

const { gql, useQuery, useMutation } = require("@apollo/client");

// Get employees
const GET_EMPLOYEES = gql`
  query {
    employees {
      id
      firstName
      lastName
      email
    }
  }
`;

// Add employee
const ADD_EMPLOYEE = gql`
  mutation ($firstName: String!, $lastName: String!, $email: String!) {
    addEmployee(firstName: $firstName, lastName: $lastName, email: $email) {
      id
      firstName
      lastName
      email
    }
  }
`;

// Update employee
const UPDATE_EMPLOYEE = gql`
  mutation (
    $id: ID!
    $firstName: String!
    $lastName: String!
    $email: String!
  ) {
    updateEmployee(
      id: $id
      firstName: $firstName
      lastName: $lastName
      email: $email
    ) {
      id
      firstName
      lastName
      email
    }
  }
`;

// Delete employee
const DELETE_EMPLOYEE = gql`
  mutation ($id: ID!) {
    deleteEmployee(id: $id)
  }
`;

function App() {
  // Fetch employees
  const { data, loading } = useQuery(GET_EMPLOYEES);

  // Mutations
  const [addEmployee] = useMutation(ADD_EMPLOYEE, {
    refetchQueries: [{ query: GET_EMPLOYEES }],
  });

  const [updateEmployee] = useMutation(UPDATE_EMPLOYEE, {
    refetchQueries: [{ query: GET_EMPLOYEES }],
  });

  const [deleteEmployee] = useMutation(DELETE_EMPLOYEE, {
    refetchQueries: [{ query: GET_EMPLOYEES }],
  });

  // Form state
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const [editId, setEditId] = useState(null);

  // Handle input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Add or Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await updateEmployee({
        variables: {
          id: editId,
          ...form,
        },
      });
    } else {
      await addEmployee({
        variables: form,
      });
    }

    setForm({
      firstName: "",
      lastName: "",
      email: "",
    });

    setEditId(null);
  };

  // Edit employee
  const handleEdit = (emp) => {
    setForm({
      firstName: emp.firstName,
      lastName: emp.lastName,
      email: emp.email,
    });

    setEditId(emp.id);
  };

  // Delete employee
  const handleDelete = (id) => {
    deleteEmployee({
      variables: { id },
    });
  };

  if (loading) return <h3>Loading...</h3>;

  return (
    <div>
      <h1>Employee Management System</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
          required
        />

        <input
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <button type="submit">{editId ? "Update" : "Add"}</button>
      </form>

      <h2>Employees List</h2>

      <table border="1">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.email}</td>

              <td>
                <button onClick={() => handleEdit(emp)}>Edit</button>

                <button onClick={() => handleDelete(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

module.exports = App;

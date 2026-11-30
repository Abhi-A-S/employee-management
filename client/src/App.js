const React = require("react");
const { useState } = React;
const { gql, useQuery, useMutation } = require("@apollo/client");

const GET = gql`
  query {
    employees {
      id
      name
      email
    }
  }
`;

const ADD = gql`
  mutation ($name: String!, $email: String!) {
    addEmployee(name: $name, email: $email) {
      id
    }
  }
`;

const UPDATE = gql`
  mutation ($id: ID!, $name: String!, $email: String!) {
    updateEmployee(id: $id, name: $name, email: $email) {
      id
    }
  }
`;

const DELETE = gql`
  mutation ($id: ID!) {
    deleteEmployee(id: $id)
  }
`;

function App() {
  const { data, loading } = useQuery(GET);

  const [add] = useMutation(ADD, {
    refetchQueries: [{ query: GET }],
  });

  const [update] = useMutation(UPDATE, {
    refetchQueries: [{ query: GET }],
  });

  const [remove] = useMutation(DELETE, {
    refetchQueries: [{ query: GET }],
  });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [id, setId] = useState("");

  const save = async (e) => {
    e.preventDefault();

    if (id) {
      await update({ variables: { id, name, email } });
    } else {
      await add({ variables: { name, email } });
    }

    setName("");
    setEmail("");
    setId("");
  };

  const edit = (emp) => {
    setId(emp.id);
    setName(emp.name);
    setEmail(emp.email);
  };

  const del = (id) => {
    remove({ variables: { id } });
  };

  if (loading) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>Employee Management</h1>

      <form onSubmit={save}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">{id ? "Update" : "Add"}</button>
      </form>

      <h2>Employee List</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>
                <button onClick={() => edit(emp)}>Edit</button>
                <button onClick={() => del(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;

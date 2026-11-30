const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");

// Employee data
let employees = [
  { id: "1", name: "John", email: "john@gmail.com" },
  { id: "2", name: "Jane", email: "jane@gmail.com" },
];

// Schema
const typeDefs = `#graphql
  type Employee {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    employees: [Employee]
  }

  type Mutation {
    addEmployee(name: String!, email: String!): Employee
    updateEmployee(id: ID!, name: String!, email: String!): Employee
    deleteEmployee(id: ID!): Boolean
  }
`;

// Resolvers
const resolvers = {
  Query: {
    employees: () => employees,
  },

  Mutation: {
    addEmployee: (_, args) => {
      const emp = { id: String(Date.now()), ...args };
      employees.push(emp);
      return emp;
    },

    updateEmployee: (_, args) => {
      const index = employees.findIndex((e) => e.id === args.id);
      if (index === -1) return null;
      employees[index] = args;
      return employees[index];
    },

    deleteEmployee: (_, args) => {
      employees = employees.filter((e) => e.id !== args.id);
      return true;
    },
  },
};

// Server
const server = new ApolloServer({ typeDefs, resolvers });

async function start() {
  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
  });
  console.log("Server running at " + url);
}

start();

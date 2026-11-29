const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");

// Employee data
let employees = [
  {
    id: "1",
    firstName: "John",
    lastName: "Doe",
    email: "john@gmail.com",
  },
  {
    id: "2",
    firstName: "Jane",
    lastName: "Smith",
    email: "jane@gmail.com",
  },
];

// GraphQL Schema
const typeDefs = `#graphql
  type Employee {
    id: ID!
    firstName: String!
    lastName: String!
    email: String!
  }

  type Query {
    employees: [Employee]
  }

  type Mutation {
    addEmployee(firstName: String!, lastName: String!, email: String!): Employee

    updateEmployee(id: ID!, firstName: String!, lastName: String!, email: String!): Employee

    deleteEmployee(id: ID!): Boolean
  }
`;

// Resolvers
const resolvers = {
  Query: {
    employees: () => employees,
  },

  Mutation: {
    // Add employee
    addEmployee: (_, args) => {
      const emp = {
        id: String(Date.now()),
        firstName: args.firstName,
        lastName: args.lastName,
        email: args.email,
      };

      employees.push(emp);
      return emp;
    },

    // Update employee
    updateEmployee: (_, args) => {
      const index = employees.findIndex((e) => e.id === args.id);

      if (index === -1) return null;

      employees[index] = {
        id: args.id,
        firstName: args.firstName,
        lastName: args.lastName,
        email: args.email,
      };

      return employees[index];
    },

    // Delete employee
    deleteEmployee: (_, args) => {
      const oldLength = employees.length;

      employees = employees.filter((e) => e.id !== args.id);

      return employees.length < oldLength;
    },
  },
};

// Create server
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Start server
async function startServer() {
  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
  });

  console.log("Server running at " + url);
}

startServer();

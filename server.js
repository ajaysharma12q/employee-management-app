const http = require("http");

const employees = [
  { id: 1, name: "Ajay", department: "DevOps" },
  { id: 2, name: "Rahul", department: "Development" },
  { id: 3, name: "Vijay", department: "Testing" }
  { id: 4, name: "Amit", department: "Cloud Engineer" }
];

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/") {
    res.end(JSON.stringify({
      application: "Employee Management API",
      status: "Running"
    }));
  } else if (req.url === "/employees") {
    res.end(JSON.stringify(employees));
  } else if (req.url === "/health") {
    res.end(JSON.stringify({ status: "Healthy" }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Route Not Found" }));
  }
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Application running on port 3000");
});

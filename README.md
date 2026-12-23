# Employee Management API

A small Node.js HTTP API created for hands-on DevOps practice.

## Endpoints

- `GET /` - application status
- `GET /employees` - employee list
- `GET /health` - health check

## Run locally

Requires Node.js 22 or later.

```bash
npm start
```

Open `http://localhost:3000/`.

## Build and run with Docker

```bash
docker build -t employee-management-app:1.0 .
docker run --rm -p 3000:3000 employee-management-app:1.0
```

## DevOps practice path

1. Push this repository to GitHub.
2. Clone it to your workstation.
3. Build and run the Docker image.
4. Create a Jenkins pipeline for build and validation.
5. Push the image to a container registry.
6. Deploy it to Kubernetes.

This is a learning/demo application and contains only sample employee data.

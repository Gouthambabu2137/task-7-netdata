# Task 7: Netdata Monitoring for Node.js Application

## Objective
This project demonstrates the setup and monitoring of a Node.js application using **Netdata**, a lightweight and real-time performance monitoring tool. The goal is to visualize system and application metrics including CPU, memory, disk, and Docker container performance.

## Tools Used
- **Node.js** (Sample application)
- **Docker** (Containerization)
- **Netdata** (Monitoring)
- **Prometheus** (Optional, used for metrics scraping)

## Project Structure
node-monitoring/
├── app.js # Node.js sample application
├── Dockerfile # Dockerfile for Node.js app
├── docker-compose.yaml # Docker Compose setup
├── package.json # Node.js dependencies
├── package-lock.json # Lock file for Node.js dependencies
├── prometheus.yml # Prometheus config
└── screenshots/ # Netdata monitoring screenshots
├── cpu_usage.png
├── memory_usage.png
├── disk_usage.png
└── docker_containers.png


## Setup Instructions

1. **Clone the repository**
```bash
git clone https://github.com/Gouthambabu2137/task-7-netdata.git
cd node-monitoring

Start Node.js application via Docker
docker-compose up -d

Start Netdata
docker run -d --name=netdata -p 19999:19999 netdata/netdata

Access Netdata Dashboard
Open http://localhost:19999

Monitored Metrics

CPU Usage: Graph showing all cores and overall CPU usage.

Memory Usage: Graph showing used and available memory.

Disk Usage: Graph showing disk read/write and usage.

Docker Containers: Graph showing resource usage of running containers.

Screenshots
cpu.png – CPU metrics

memory.png – Memory metrics

disk.png – Disk metrics

docker.png – Docker container metrics

Outcome

This project demonstrates lightweight real-time monitoring of Node.js applications and system resources using Netdata.
It provides insight into performance metrics and container health for easier debugging and maintenance.


###Author###

Goutham Babu

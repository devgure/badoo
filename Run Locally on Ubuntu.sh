# 1. Install dependencies
sudo apt update
sudo apt install nodejs npm docker.io docker-compose postgresql redis-server

# 2. Start Docker
sudo systemctl start docker

# 3. Copy .env
cp .env.example .env

# 4. Build and run
docker-compose up --build
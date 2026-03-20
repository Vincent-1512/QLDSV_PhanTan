FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Mở port mặc định của Vite
EXPOSE 5173

# Chạy Vite và cho phép truy cập từ mạng ngoài (host)
CMD ["npm", "run", "dev", "--", "--host"]
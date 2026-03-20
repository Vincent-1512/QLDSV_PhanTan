# Sử dụng Node.js bản nhẹ
FROM node:18-alpine

# Tạo thư mục làm việc trong container
WORKDIR /app

# Copy các file cấu hình và cài đặt thư viện
COPY package*.json ./
RUN npm install

# Copy toàn bộ source code
COPY . .

# Mở port 3000 cho Backend
EXPOSE 3000

# Lệnh chạy server (Tùy thuộc vào package.json của bạn, thường là ts-node-dev hoặc npm run dev)
CMD ["npm", "run", "dev"]
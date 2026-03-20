import sql from 'mssql';
import dotenv from 'dotenv';

dotenv.config();

// Khởi tạo một Map để lưu trữ các Pool kết nối đã được tạo
const pools = new Map<string, sql.ConnectionPool>();

export const getPool = async (port: number, user?: string, password?: string) => {
    // Tạo một key duy nhất cho mỗi tài khoản ở từng Server (VD: "1433-sa" hoặc "1434-user_sv")
    const dbUser = user || process.env.DB_USER || '';
    const poolKey = `${port}-${dbUser}`;

    // NẾU POOL ĐÃ TỒN TẠI: Tái sử dụng ngay lập tức (Tăng tốc độ API x10 lần)
    if (pools.has(poolKey)) {
        return pools.get(poolKey) as sql.ConnectionPool;
    }

    // NẾU CHƯA CÓ: Tạo mới cấu hình
    const config: sql.config = {
        user: dbUser,
        password: password || process.env.DB_PASSWORD,
        server: process.env.DB_SERVER || 'localhost',
        database: process.env.DB_NAME,
        port: port,
        options: {
            encrypt: false,
            trustServerCertificate: true,
        },
        // Cấu hình Pool siêu tối ưu
        pool: {
            max: 10, // Tối đa 10 kết nối cùng lúc cho mỗi user
            min: 0,
            idleTimeoutMillis: 30000 // Tự đóng kết nối nếu để không 30s
        }
    };

    try {
        // Khởi tạo và lưu vào Map để dùng cho các lần sau
        const pool = await new sql.ConnectionPool(config).connect();
        pools.set(poolKey, pool);
        console.log(`🔌 Đã tạo Pool kết nối mới cho [${poolKey}]`);
        return pool;
    } catch (error) {
        console.error(`❌ Lỗi kết nối CSDL tại [${poolKey}]:`, error);
        throw error;
    }
};
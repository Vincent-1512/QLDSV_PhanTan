import express from 'express';
import cors from 'cors';
import { getPool } from './database.js'; // Nhớ có đuôi .js khi dùng ESM

const app = express();
app.use(cors());
app.use(express.json());

app.post('/login', async (req, res) => {
    const { username, password, role, serverType } = req.body;
    // GOC port 1433, SAO port 1434 (theo cấu trúc Docker của bạn)
    const port = serverType === 'GOC' ? 1433 : 1434;

    try {
        if (role === 'GIANGVIEN') {
            const pool = await getPool(port, username, password);
            const result = await pool.request()
                .input('TENLOGIN', username)
                .execute('SP_DANGNHAP');

            res.json({ success: true, user: result.recordset[0] });
        } else {
            // Sinh viên dùng login sv chung kết nối ban đầu [cite: 39, 65, 125]
            const pool = await getPool(port, 'user_sv', '@Dat1512');
            const result = await pool.request()
                .input('MASV', username)
                .query('SELECT MASV, HO, TEN, PASSWORD FROM SINHVIEN WHERE MASV = @MASV');

            const sv = result.recordset[0];
            if (sv && sv.PASSWORD === password) {
                res.json({ success: true, user: { USERNAME: sv.MASV, HOTEN: sv.HO + ' ' + sv.TEN, NHOM: 'SV' } });
            } else {
                res.status(401).json({ success: false, message: 'Sai mã SV hoặc mật khẩu' });
            }
        }
    } catch (error) {
        console.error("Lỗi đăng nhập:", error);
        res.status(500).json({ success: false, message: 'Lỗi kết nối CSDL', error });
    }
});

app.listen(3000, () => console.log('🚀 Backend đang chạy tại port 3000!'));
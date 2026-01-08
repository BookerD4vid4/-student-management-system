// middleware/logger.js
function logger(req, res, next) {
    // 1. เก็บเวลาเริ่มต้น
    const start = Date.now(); 

    // 2. ดักจับ event เมื่อ response ส่งข้อมูลเสร็จสิ้น
    res.on('finish', () => {
        // 3. คำนวณเวลาที่ใช้ (เวลาปัจจุบัน - เวลาเริ่มต้น)
        const duration = Date.now() - start;
        const time = new Date().toISOString();
        
        // 4. แสดงผล: [เวลา] Method URL -> ใช้เวลา ms
        console.log(`[${time}] ${req.method} ${req.originalUrl} -> ${duration}ms`);
    });

    next(); // ไปทำงานต่อ
}

module.exports = logger;
const express = require('express');
const { body, validationResult } = require('express-validator');
const pool = require('../config/db');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/', [
    body('name').notEmpty().withMessage('姓名不能为空'),
    body('phone').matches(/^1[3-9]\d{9}$/).withMessage('请输入正确的手机号')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { name, phone, userId } = req.body;

    try {
        const [result] = await pool.execute(
            'INSERT INTO appointments (user_id, name, phone) VALUES (?, ?, ?)',
            [userId || null, name, phone]
        );

        res.status(201).json({
            message: '预约成功',
            appointment: {
                id: result.insertId,
                name,
                phone,
                status: 0
            }
        });
    } catch (error) {
        console.error('预约失败:', error);
        res.status(500).json({ message: '服务器内部错误' });
    }
});

router.get('/', authMiddleware, async (req, res) => {
    try {
        const [appointments] = await pool.execute(
            'SELECT * FROM appointments WHERE user_id = ? ORDER BY created_at DESC',
            [req.user.userId]
        );

        res.json(appointments);
    } catch (error) {
        console.error('获取预约记录失败:', error);
        res.status(500).json({ message: '服务器内部错误' });
    }
});

module.exports = router;
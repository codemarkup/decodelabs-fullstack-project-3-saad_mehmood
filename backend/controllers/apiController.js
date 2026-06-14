const pool = require('../config/db');

const getHealth = (req, res) => {
    res.status(200).json({ status: 'UP', message: 'Server is running healthily with MySQL connection available.' });
};

const getStats = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT COUNT(*) as count FROM messages');
        res.status(200).json({
            success: true,
            data: {
                totalMessages: rows[0].count,
                uptime: process.uptime(),
                memoryUsage: process.memoryUsage()
            }
        });
    } catch (error) {
        console.error('Stats error:', error);
        res.status(500).json({ success: false, message: 'Server error retrieving stats.' });
    }
};

const getMessages = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM messages ORDER BY created_at DESC');
        res.status(200).json({ success: true, count: rows.length, data: rows });
    } catch (error) {
        console.error('Get messages error:', error);
        res.status(500).json({ success: false, message: 'Server error retrieving messages.' });
    }
};

const getMessageById = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await pool.query('SELECT * FROM messages WHERE id = ?', [id]);
        
        if (rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Message not found.' });
        }
        
        res.status(200).json({ success: true, data: rows[0] });
    } catch (error) {
        console.error('Get message by ID error:', error);
        res.status(500).json({ success: false, message: 'Server error retrieving message.' });
    }
};

const createMessage = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        
        const [result] = await pool.query(
            'INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)',
            [name, email, subject, message]
        );
        
        res.status(201).json({ 
            success: true, 
            message: 'Message created successfully.',
            data: { id: result.insertId, name, email, subject, message }
        });
    } catch (error) {
        console.error('Create message error:', error);
        res.status(500).json({ success: false, message: 'Server error creating message.' });
    }
};

const updateMessage = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, subject, message } = req.body;
        
        const [result] = await pool.query(
            'UPDATE messages SET name = ?, email = ?, subject = ?, message = ? WHERE id = ?',
            [name, email, subject, message, id]
        );
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Message not found to update.' });
        }
        
        res.status(200).json({ 
            success: true, 
            message: 'Message updated successfully.' 
        });
    } catch (error) {
        console.error('Update message error:', error);
        res.status(500).json({ success: false, message: 'Server error updating message.' });
    }
};

const deleteMessage = async (req, res) => {
    try {
        const { id } = req.params;
        
        const [result] = await pool.query('DELETE FROM messages WHERE id = ?', [id]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'Message not found to delete.' });
        }
        
        res.status(200).json({ success: true, message: 'Message deleted successfully.' });
    } catch (error) {
        console.error('Delete message error:', error);
        res.status(500).json({ success: false, message: 'Server error deleting message.' });
    }
};

module.exports = {
    getHealth,
    getStats,
    getMessages,
    getMessageById,
    createMessage,
    updateMessage,
    deleteMessage
};

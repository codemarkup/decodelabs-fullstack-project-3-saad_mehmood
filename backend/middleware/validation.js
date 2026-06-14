const validateMessageInput = (req, res, next) => {
    const { name, email, subject, message } = req.body;
    const errors = [];

    if (!name || name.trim().length < 2) {
        errors.push('Name is required and must be at least 2 characters.');
    }
    
    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!email || !emailRegex.test(email)) {
        errors.push('A valid email address is required.');
    }

    if (!subject || subject.trim() === '') {
        errors.push('Subject is required.');
    }
    
    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors
        });
    }

    next();
};

const validateIdParam = (req, res, next) => {
    const { id } = req.params;
    
    if (!id || isNaN(id) || parseInt(id) <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid ID parameter. Must be a positive integer.'
        });
    }
    
    next();
};

module.exports = {
    validateMessageInput,
    validateIdParam
};

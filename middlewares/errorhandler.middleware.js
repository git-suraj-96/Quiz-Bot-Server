const errorHandler = (err, req, res, next) => {
    console.log("This is from Error-Handler File.");
    console.error(err.stack);

    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
};

module.exports = errorHandler;
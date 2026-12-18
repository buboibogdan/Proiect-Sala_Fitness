function errorHandler(err, req, res, next) {
    console.error("Eroare:", err.message);

    res.status(500).json({
        success: false,
        message: "Eroare internă de server"
    });
}

module.exports = errorHandler;
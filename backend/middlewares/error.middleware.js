const errorHandler = async (err, req, res, next) => {
  try {
    console.log(err);
    res.status(err.statusCode || 400).json({
      success: false,
      message: err.message,
    });
  } catch (error) {
    console.log("Error occurred while handling another error", error.message);
    res.status(error.statusCode || 400).send("Error Occurred");
  }
};

export default errorHandler;

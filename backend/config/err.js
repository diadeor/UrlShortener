const throwError = (msg, errCode) => {
  const error = new Error(msg);
  error.statusCode = errCode;
  throw error;
};

export default throwError;

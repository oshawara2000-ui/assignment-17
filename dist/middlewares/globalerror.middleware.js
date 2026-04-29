export function globalerrorhandlingmiddleware(err, req, res, next) {
    const statusCode = err.statuscode || 500;
    res.status(statusCode).json({ err: err.message, cause: err.cause, stack: err.stack, errmsg: JSON.stringify(err) });
}

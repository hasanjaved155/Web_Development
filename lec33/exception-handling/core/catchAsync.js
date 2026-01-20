function catchAsync(callback) {
    console.log('Entering catch async');
    return (req, res, next) => {
        callback(req, res, next)
            .catch((err) => {
                next(err);
            })
    }
}

module.exports = catchAsync;
const asyncHandler = (controller) => {
    return async (req, res, next) => {
        // 1. try: call the controller and wait for it
        try {
            await controller(req, res, next);
        } // 2. catch: hand the error to Express
        catch (err) {
            next(err);
        }
    };
};
module.exports = asyncHandler;

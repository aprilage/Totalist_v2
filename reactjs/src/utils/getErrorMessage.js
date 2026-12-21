function getErrorMessage(err) {
    const GENERIC_MESSAGE = "Something went wrong. Please try again.";
    if (typeof err.response?.data?.error === 'string') {
        return err.response.data.error;
    }
    if (err.response) {
        return GENERIC_MESSAGE;
    }
    if (err.request) {
        return "Can't reach the server.";
    }
    return GENERIC_MESSAGE;
}

export default getErrorMessage;
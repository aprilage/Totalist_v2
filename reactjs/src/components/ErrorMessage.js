import React from 'react';
const styles = {
    errormsg: {
        backgroundColor: 'pink',
        color: 'red',
        fontWeight: 'bold',
        padding: '0.5rem',
        marginBottom: '0.5rem',
    }
}

function ErrorMessage({ message }) {
    return (

        <p
            style={styles.errormsg}
            role="alert"
        >
            {message}
        </p>


    )
}

export default ErrorMessage;
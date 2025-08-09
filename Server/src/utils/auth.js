import jwt from 'jsonwebtoken';

export const genAuthToken = (user_ID, res) => {
    const token = jwt.sign({ user_ID }, process.env.JWT_SECRET, {
        expiresIn: '1d',
    }); 

    res.cookie('secret', token, {
        maxAge : 1000 * 60 * 60 * 24, // 1 day
        httpOnly: true,
        sameSite: "strict",
        secure: false, // Set to true if using HTTPS
    });
}
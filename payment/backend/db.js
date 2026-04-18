const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://chetanbava1437:z6mHf3UDiVP3bfp3@paymenthub.rwsubmz.mongodb.net/paymentHub");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        require: true,
        unique: true,
        trim: true,
        lowercase: true,
        minLength: 3,
        maxLength: 30
    }, 
    password: {
        type: String,
        require: true,
        minLength: 6
    }, 
    firstName: {
        type: String,
        require: true,
        trim: true,
        minLength: 1,
        maxLength: 50
    }, 
    lastName: {
        type: String,
        require: true,
        trim: true,
        minLength: 1,
        maxLength: 50
    }
});

const accountSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    balance: {
        type: Number,
        require: true
    }
});

const User = mongoose.model('User', userSchema);
const Account = mongoose.model('Account', accountSchema);

module.exports = {
    User,
    Account
};
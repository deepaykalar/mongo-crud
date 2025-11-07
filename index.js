const mongoose = require("mongoose")

//connection 
mongoose.connect('mongodb://127.0.0.1:27017/emp-database')
    .then(() => console.log("mongodb connect"))
    .catch((err) => console.log("mongo error", err))
//Schema
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    jobTitle: {
        type: String,
    },
    gender: {
        type: String,
    },


})

const User = mongoose.model("user", userSchema);

//insert

// async function createUser() {
//     const user = new User({
//         firstName: "Deepa",
//         lastName: "Kalar",
//         emai: "deepa@example.com",
//         jobTitle: "Developer",
//         gender: "Female"
//     });
//     await user.save();
//     console.log("User created:", user);
// }


async function createUser() {
    const users = [
        {
            firstName: "Rahul",
            lastName: "Sharma",
            email: "rahul@gmail.com",
            jobTitle: "Tester",
            gender: "Male",
        },
        {
            firstName: "deepa",
            lastName: "k",
            email: "d@gmail.com",
            jobTitle: "developer",
            gender: "feMale",
        },

        {
            firstName: "Viksh",
            lastName: "Patil",
            email: "viksh@example.com",
            jobTitle: "Designer",
            gender: "male"
        }
    ];

    const result = await User.insertMany(users);
    console.log("Users created:", result);
}


//Fetch

async function getUsers() {
    const users = await User.find();
    console.log("All users:", users);


}

//update
async function updateUser() {
    const updated = await User.updateOne(
        { firstName: "Deepa" },
        { $set: { jobTitle: "Full Stack Developer" } }
    );
    console.log("Update result:", updated);
}

//Delete
async function deleteUser() {
    const deleted = await User.deleteOne({ firstName: "Deepa" });
    console.log("Deleted:", deleted);
}
async function runCRUD() {
    await createUser();
    await getUsers();
    await updateUser();
    await getUsers();
    await deleteUser();
    await getUsers();
}

runCRUD();
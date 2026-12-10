import { getUserById } from "../services/userService.js"

const test = async() => {
    const user = await getUserById("user_101");
    console.log(user);
};

test();
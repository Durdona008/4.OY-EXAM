const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { read_file, write_file } = require("../API/file.system");

const USERS_FILE = "users.json";
const SECRET = "TODO_SECRET_KEY";

//REGISTER

const register = async (req, res) => {
  const { username, password } = req.body;
  const users = read_file(USERS_FILE);

  const exists = users.find(u => u.username === username);
  if (exists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  users.push({
    id: Date.now(),
    username,
    password: hashedPassword
  });

  write_file(USERS_FILE, users);
  res.status(200).json({ message: "Muvaffaqiyatli royxatdan otgan" });
};


//LOGIN

const login = async (req, res) => {
  const { username, password } = req.body;
  const users = read_file(USERS_FILE);

  const user = users.find(u => u.username === username);
  if (!user) {
    return res.status(404).json({ message: "foydalanuvchi topilmadi" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: "parol xato!" });
  }

  const token = jwt.sign(
    { id: user.id, username: user.username },
    SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
};

module.exports = { register, login, SECRET };
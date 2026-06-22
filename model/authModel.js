const db = require("../config/db")
const User = {
findByEmail: async (email) => {
    const [rows] = await db.query('SELECT * FROM  users WHERE email = ?', [email]);
    return rows[0] || null
    
},
createuser: async ({ fullname, phonenumber, address, email, password}) => {
   // const hashedPassword = await bcrypt.hash(password, 8);
  const [result] = await db.query(
       'INSERT INTO users (fullname, phonenumber, address, email, password) VALUES (?, ?, ?, ?, ?, ? )', [fullname, phonenumber, address, email, password]
   )
    return result.insertId;
},
}
module.exports = User;
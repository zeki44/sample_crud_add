import mariadb from 'mariadb';

const pool=mariadb.createPool({
   host:"localhost",
   user:"root",
   password:"12345",
   database:"user_master",
   port:3308 
});
export default pool;
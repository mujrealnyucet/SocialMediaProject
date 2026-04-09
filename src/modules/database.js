import * as mariadb from 'mariadb'

export const db = await mariadb.createConnection({
	host: '127.0.0.1',
	user: 'root',
	password: 'rootpass',
	database: 'socialmediaproject'
});

/* IMPORTANT: import your database silly */
// export const db = await mariadb.createConnection({
// 	host: 'mysqlstudenti.litv.sssvt.cz',
// 	user: 'trzilvojtech',
// 	password: '123456',
// 	database: '4a1_trzilvojtech_db1'
// });
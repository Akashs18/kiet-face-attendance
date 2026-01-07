const { Pool } = require('pg');

const pool = new Pool({
  user: 'firstdemo_examle_user',
  password: '6LBDu09slQHqq3r0GcwbY1nPera4H5Kk',
  host: 'localhostdpg-d50evbfgi27c73aje1pg-a.oregon-postgres.render.com',
  port: 5432,
  database: 'attendance_db'
});

module.exports = pool;

const postgres = require('postgres')

const sql = postgres({
    host: 'ep-restless-dream-aefm75mf-pooler.c-2.us-east-2.aws.neon.tech',
    port: 5432,
    database: 'neondb',
    username: 'neondb_owner',
    password: 'npg_Y49enoZatXAd',
    ssl: true

})

module.exports = sql
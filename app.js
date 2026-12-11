const http = require('http');

const message = () => 'Hello from Jenkins CI/CD! Version 1';

if (require.main === module) {
  http.createServer((req, res) => res.end(message()))
    .listen(3000, () => console.log('Running on port 3000'));
}

module.exports = { message };

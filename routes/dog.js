const express = require('express');
const router = express.Router();
const request = require('request');

router.get('/', function(req, res) {
  request('https://dog.ceo/api/breeds/image/random', function(error, response, body) {
    if (!error && response.statusCode == 200) {
      const data = JSON.parse(body);

      res.send(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Dog API Example</title>
        </head>
        <body>
          <h1>Dog API Example</h1>
          <p>Random dog image from Dog API</p>
          <img src="${data.message}" alt="Random dog image" width="400">
          <p>${data.message}</p>
        </body>
        </html>
      `);
    } else {
      res.status(500).send('Dog API error');
    }
  });
});

module.exports = router;
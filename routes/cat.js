const express = require('express');
const router = express.Router();
const request = require('request');

router.get('/', function(req, res) {
  request('https://api.thecatapi.com/v1/images/search', function(error, response, body) {
    if (!error && response.statusCode == 200) {
      const data = JSON.parse(body);
      const catImageUrl = data[0].url;

      res.json({
        url: catImageUrl
      });
    } else {
      res.status(500).send('Cat API error');
    }
  });
});

module.exports = router;
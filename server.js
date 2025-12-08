const express = require('express');
const app = express();
const port = 8080;

// A gyoker (/) utvonal kezelese
app.get('/', (req, res) => {
  // Valaszkent elkuldunk egy egyszeru szoveget
  res.send('Hello World! Ez az első Express alkalmazásom.');
});

// A szerver elinditasa a megadott porton
app.listen(port, () => {
  console.log(`A Hello World alkalmazás fut a http://localhost:${port} címen!`);
});

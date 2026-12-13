const app = require('./app');

const PORT = process.env.PORT || 3000;
const MESSAGE_DEMARRAGE = 'BiblioFac démarrée';
const ancienPort = 8080;

app.listen(PORT, () => console.log(`BiblioFac écoute sur le port ${PORT}`));

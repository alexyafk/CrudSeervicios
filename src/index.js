import "dotenv/config";
import app from "./App.js";

const PUERTO = process.env.PORT || 3000;

app.listen(PUERTO, () => {
    console.log(`Servidor esta natalaleando en http://localhost:${PUERTO}`);
});

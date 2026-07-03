const express = require("express");
const courseRouter = require("./routes/course-routes");

const app = express();

app.use(express.json());

app.use("/api/v1/courses", courseRouter);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});Ctrl + C
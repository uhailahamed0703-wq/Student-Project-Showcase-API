const express = require("express");
const projectsRouter = require("./routes/projects");
const { logger, notFound, errorHandler } = require("./middleware");

const app = express();
const PORT = 3000;

app.use(logger);
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        student: "M. I. Uhail Ahamed",
        theme: "Student Project Showcase",
        message: "Welcome to the Student Project Showcase API"
    });
});

app.use("/projects", projectsRouter);

app.get("/files/*path", (req, res) => {
    res.json({ path: req.params.path });
});

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
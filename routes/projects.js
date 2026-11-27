const express = require("express");
const { requireAuth } = require("../middleware");

const router = express.Router();

const projects = [
    {
        id: 1,
        projectName: "Campus Navigation App",
        studentName: "Alya Putri",
        department: "informatics",
        year: 2026,
        status: "Completed"
    },
    {
        id: 2,
        projectName: "Smart Drainage Model",
        studentName: "Rizky Pratama",
        department: "civil",
        year: 2025,
        status: "Completed"
    },
    {
        id: 3,
        projectName: "Solar Water Pump",
        studentName: "Nadia Rahman",
        department: "mechanical",
        year: 2026,
        status: "Ongoing"
    },
    {
        id: 4,
        projectName: "Library Queue Tracker",
        studentName: "Dimas Saputra",
        department: "informatics",
        year: 2026,
        status: "Ongoing"
    },
    {
        id: 5,
        projectName: "Pedestrian Bridge Model",
        studentName: "Siti Aisyah",
        department: "civil",
        year: 2026,
        status: "Ongoing"
    }
];

let nextId = 6;
const departments = ["informatics", "civil", "mechanical"];

function validateProject(body) {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return "Send a JSON object";
    } else if (typeof body.projectName !== "string" || !body.projectName.trim()) {
        return "projectName is required";
    } else if (typeof body.studentName !== "string" || !body.studentName.trim()) {
        return "studentName is required";
    } else if (!departments.includes(body.department)) {
        return "department must be informatics, civil, or mechanical";
    } else if (!Number.isInteger(body.year) || body.year < 1000 || body.year > 9999) {
        return "year must be a four-digit number";
    } else if (body.status !== "Ongoing" && body.status !== "Completed") {
        return "status must be Ongoing or Completed";
    }

    return null;
}

function projectFields(body) {
    return {
        projectName: body.projectName.trim(),
        studentName: body.studentName.trim(),
        department: body.department,
        year: body.year,
        status: body.status
    };
}

function findProjectIndex(id) {
    const index = projects.findIndex(project => project.id === Number(id));

    if (index === -1) {
        const error = new Error("Project not found");
        error.status = 404;
        throw error;
    }

    return index;
}

// With no department in the URL, return all projects.
router.get("/department{/:name}", (req, res) => {
    const { name } = req.params;

    if (!name) {
        return res.json(projects);
    }

    const matches = projects.filter(project => project.department === name.toLowerCase());
    res.json(matches);
});

router.route("/")
    .get((req, res) => {
        res.json(projects);
    })
    .post((req, res) => {
        const problem = validateProject(req.body);

        if (problem) {
            return res.status(400).json({ error: problem });
        }

        const project = { id: nextId, ...projectFields(req.body) };
        nextId += 1;
        projects.push(project);
        res.status(201).json(project);
    });

router.route("/:id")
    .get(async (req, res) => {
        const index = findProjectIndex(req.params.id);
        res.json(projects[index]);
    })
    .put(async (req, res) => {
        const index = findProjectIndex(req.params.id);
        const problem = validateProject(req.body);

        if (problem) {
            return res.status(400).json({ error: problem });
        }

        const updatedProject = {
            id: projects[index].id,
            ...projectFields(req.body)
        };

        projects[index] = updatedProject;
        res.json(updatedProject);
    })
    .delete(requireAuth, async (req, res) => {
        const index = findProjectIndex(req.params.id);
        const [deletedProject] = projects.splice(index, 1);
        res.json({ message: "Project deleted", project: deletedProject });
    });

module.exports = router;
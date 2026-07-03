const fs = require("fs");

let courses = JSON.parse(
    fs.readFileSync("./data/s5-data.json", "utf-8")
);

// GET All Courses
const getAllCourses = (req, res) => {
    res.status(200).json({
        status: "success",
        count: courses.length,
        data: {
            courses,
        },
    });
};

// GET Course By ID
const getCourseById = (req, res) => {
    const courseId = +req.params.id;

    const course = courses.find((c) => c.id === courseId);

    if (!course) {
        return res.status(404).json({
            status: "error",
            message: "Course not found",
        });
    }

    res.status(200).json({
        status: "success",
        data: {
            course,
        },
    });
};

// POST Course
const createCourse = (req, res) => {
    const id = courses.length > 0 ? courses[courses.length - 1].id + 1 : 1;

    const course = {
        id,
        ...req.body,
    };

    courses.push(course);

    fs.writeFile(
        "./data/s5-data.json",
        JSON.stringify(courses, null, 2),
        (err) => {
            if (err) {
                return res.status(500).json({
                    status: "error",
                    message: "Failed to write data to file.",
                });
            }

            res.status(201).json({
                status: "success",
                message: "Course added",
                data: {
                    course,
                },
            });
        }
    );
};

// PATCH Course
const updateCourse = (req, res) => {
    const courseId = +req.params.id;

    const course = courses.find((c) => c.id === courseId);
    const index = courses.findIndex((c) => c.id === courseId);

    if (!course) {
        return res.status(404).json({
            status: "error",
            message: "Course not found",
        });
    }

    const updatedCourse = Object.assign(course, req.body);

    courses[index] = updatedCourse;

    fs.writeFile(
        "./data/s5-data.json",
        JSON.stringify(courses, null, 2),
        (err) => {
            if (err) {
                return res.status(500).json({
                    status: "error",
                    message: "Server error",
                });
            }

            res.status(200).json({
                status: "success",
                message: "Course updated successfully",
                data: {
                    course: updatedCourse,
                },
            });
        }
    );
};

// DELETE Course
const deleteCourse = (req, res) => {
    const courseId = +req.params.id;

    const course = courses.find((c) => c.id === courseId);
    const index = courses.findIndex((c) => c.id === courseId);

    if (!course) {
        return res.status(404).json({
            status: "error",
            message: "Course not found",
        });
    }

    courses.splice(index, 1);

    fs.writeFile(
        "./data/s5-data.json",
        JSON.stringify(courses, null, 2),
        (err) => {
            if (err) {
                return res.status(500).json({
                    status: "error",
                    message: "Server error",
                });
            }

            res.status(200).json({
                status: "success",
                message: "Course deleted successfully",
                data: {
                    course,
                },
            });
        }
    );
};

module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse,
};
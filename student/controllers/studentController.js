
// import Student from "../models/studentModel.js";

// export const createStudent = async (req, res) => {
//   try {
//     const {
//       firstName,
//       lastName,
//       email,
//       age,
//       className,
//     } = req.body;

//     if (!firstName || !lastName || !email || age == null || !className) {
//       return res.status(400).json({
//         success: false,
//         message: "All fields are required",
//       });
//     }

//     const existingStudent = await Student.findOne({ email });

//     if (existingStudent) {
//       return res.status(409).json({
//         success: false,
//         message: "Email already exists",
//       });
//     }

//     const student = await Student.create({
//       firstName,
//       lastName,
//       email,
//       age,
//       className,
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Student created successfully",
//       data: student,
//     });

//   } catch (error) {
//     console.error(error);

//     return res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//       error: error.message,
//     });
//   }
// };

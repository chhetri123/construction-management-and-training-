const {z}=require("zod")

const jobValidation = z.object({
    body:z.object({ title: z.string({required_error:"Title is required"}),
    description: z.string({required_error:"Description is required"}),
    work_field: z.string({required_error: "Work field is required"}),
    job_requirements: z.string({required_error:"Job requirements are required"}),
    salary_range: z.string({required_error:"Salary range is required"}),
    type: z.enum(["full-time", "part-time", "contract", "temporary"])})
   
});

const jobUpdateValidation = z.object({
body:z.object({
 title: z.string({required_error:"Title is required"}).optional(),
    description: z.string({required_error:"Description is required"}).optional(),
    work_field: z.string({required_error: "Work field is required"}).optional(),
    job_requirements: z.string({required_error:"Job requirements are required"}).optional(),
    salary_range: z.string({required_error:"Salary range is required"}).optional(),
    type: z.enum(["full-time", "part-time", "contract", "temporary"]).optional()
})   
});


module.exports = {
    jobValidation,
    jobUpdateValidation
};
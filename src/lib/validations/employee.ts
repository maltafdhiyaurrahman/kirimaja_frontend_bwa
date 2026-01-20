import { z } from "zod";

// Base employee schema
export const employeeBaseSchema = z.object({
	name: z
		.string()
		.min(2, "Nama minimal 2 karakter")
		.max(100, "Nama maksimal 100 karakter"),
	email: z.string().email("Email harus valid"),
	phone_number: z
		.string()
		.min(10, "Nomor telepon minimal 10 digit")
		.regex(/^[0-9+\-\s()]+$/, "Format nomor telepon tidak valid"),
	type: z.enum(["courier", "admin"], {
		required_error: "Pilih tipe karyawan",
	}),
	branch_id: z.coerce.number().min(1, "Pilih cabang"),
});

// Schema for creating employee (includes password)
export const createEmployeeSchema = z.object({
	email: z
		.string()
		.min(1, "Email harus diisi")
		.email("Email harus valid"),
	name: z
		.string()
		.min(1, "Nama minimmal 1 karakter")
		.max(100, "Nama maksimal 100 karakter"),
	phone_number: z
		.string()
		.min(10, "Nomor telepon minimal 10 digit")
		.max(15, "Nomor telepon minimal 15 digit")
		.regex(/^[0-9+\-\s()]+$/, "Format nomor telepon tidak valid"),
	type: z
		.enum(["courier", "admin"], {
			required_error: "Pilih tipe karyawan",
		}),
	role_id: z.coerce.number().min(1, "Pilih Role"),
	branch_id: z.coerce.number().min(1, "Pilih cabang"),
	password: z
		.string()
		.min(6, "Password minimal 6 karakter")
		.max(50, "Password minimal 50 karakter")
});

// Schema for updating employee (optional fields)
export const updateEmployeeSchema = z.object({
	email: z
		.string()
		.min(1, "Email harus diisi")
		.email("Email harus valid")
		.optional(),
	name: z
		.string()
		.min(1, "Nama minimmal 1 karakter")
		.max(100, "Nama maksimal 100 karakter")
		.optional(),
	phone_number: z
		.string()
		.min(10, "Nomor telepon minimal 10 digit")
		.max(15, "Nomor telepon minimal 15 digit")
		.regex(/^[0-9+\-\s()]+$/, "Format nomor telepon tidak valid")
		.optional(),
	type: z
		.enum(["courier", "admin"], {
			required_error: "Pilih tipe karyawan",
		})
		.optional(),
	role_id: z.coerce.number().min(1, "Pilih Role").optional(),
	branch_id: z.coerce.number().min(1, "Pilih cabang").optional(),
	password: z
		.string()
		.min(6, "Password minimal 6 karakter")
		.max(50, "Password minimal 50 karakter")
		.optional()
		.or(z.literal("")),
});

export const createEmployeeBranchSchema = z.object({
	user_id: z.number().min(1, "User harus diisi"),
	branch_id: z.number().min(1, "branch harus diisi"),
})

// Type exports
export type CreateEmployeeFormData = z.infer<typeof createEmployeeSchema>
export type UpdateEmployeeFormData = z.infer<typeof updateEmployeeSchema>
export type UpdateEmployeeBranchFormData = z.infer<typeof createEmployeeBranchSchema>

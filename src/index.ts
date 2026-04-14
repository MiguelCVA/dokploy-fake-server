import Elysia from "elysia"
import z from "zod"

const app = new Elysia()

app.post(
	"/licenses/validate",
	async (ctx) => {
		const { licenseKey, ip } = ctx.body
		console.log(`[FAKE] Validate request - Key: ${licenseKey} | IP: ${ip}`)

		return ctx.status("OK", { valid: true })
	},
	{
		body: z.object({
			licenseKey: z.string(),
			ip: z.string(),
		}),
	},
)

app.post(
	"/licenses/activate",
	async (ctx) => {
		const { licenseKey, ip } = ctx.body
		console.log(`[FAKE] Activate request - Key: ${licenseKey} | IP: ${ip}`)

		return ctx.status("OK", {
			success: true,
			message: "License activated successfully (fake)",
		})
	},
	{
		body: z.object({
			licenseKey: z.string(),
			ip: z.string(),
		}),
	},
)

app.post("/licenses/deactivate", async (ctx) => {
	console.log("[FAKE] Deactivate request")

	return ctx.status("OK", {
		success: true,
	})
})

app.listen(4040)

console.log("✅ Servidor fake de licença rodando em http://localhost:4040")
console.log(
	"   Aponta o Dokploy para essa URL e todas as licenças vão ser consideradas válidas.",
)

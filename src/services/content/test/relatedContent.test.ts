import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { describe, expect, it } from "vitest"
import SUPPORTED_LANGUAGES from "@/i18n/supportedLanguages"
import type ProjectRecord from "@/types/project/ProjectRecord.types"

const MNIST = "01a131df-93ee-72f3-8c7a-f67501e47a7a"
const CLUSTERING = "01a1323d-b9bc-73c0-8bac-2e93e30ee193"
const KICKER_IQ = "01a23cad-561e-7eff-9fdc-9938e2915fa0"

async function readProjects(language: string): Promise<ProjectRecord[]> {
    const text = await readFile(
        join(process.cwd(), "public", "content", language, "projects.json"),
        "utf-8"
    )
    const parsed: { items: ProjectRecord[] } = JSON.parse(text)

    return parsed.items
}

describe.each(SUPPORTED_LANGUAGES)("relacionados do conteúdo real em %s", (language) => {
    it("liga MNIST Classifier e Player Profile Clustering um ao outro, sem texto de motivo", async () => {
        const projects = await readProjects(language)
        const mnist = projects.find((project) => project.id === MNIST)
        const clustering = projects.find((project) => project.id === CLUSTERING)

        expect(mnist?.related.map((item) => item.id)).toEqual([CLUSTERING])
        expect(clustering?.related.map((item) => item.id)).toEqual([MNIST])
        expect(Object.keys(mnist?.related[0] ?? {})).toEqual(["id"])
        expect(Object.keys(clustering?.related[0] ?? {})).toEqual(["id"])
    })

    it("liga o Kicker IQ ao Player Profile Clustering, sem texto de motivo", async () => {
        const projects = await readProjects(language)
        const kickerIq = projects.find((project) => project.id === KICKER_IQ)

        expect(kickerIq?.related).toEqual([{ id: CLUSTERING }])
    })

    it("deixa os outros onze projetos sem relacionados", async () => {
        const projects = await readProjects(language)
        const others = projects.filter(
            (project) => ![MNIST, CLUSTERING, KICKER_IQ].includes(project.id)
        )

        expect(others).toHaveLength(11)
        expect(others.every((project) => project.related.length === 0)).toBe(true)
    })
})

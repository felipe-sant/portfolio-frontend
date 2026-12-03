import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { afterEach, describe, expect, it } from "vitest"
import SUPPORTED_LANGUAGES from "@/i18n/supportedLanguages"
import buildCurrentTimeline from "@/services/content/buildCurrentTimeline"
import listResponse from "@/services/content/schemas/listResponse.schema"
import profileSchema from "@/services/content/schemas/profile.schema"
import projectRecordSchema from "@/services/content/schemas/projectRecord.schema"
import timelineItemRecordSchema from "@/services/content/schemas/timelineItemRecord.schema"
import validateContent from "@/services/content/validation/validateContent"
import readContentSnapshot from "@/testUtils/readContentSnapshot"
import relaxAsyncUtilTimeout from "@/testUtils/relaxAsyncUtilTimeout"
import type ContentIssue from "@/types/content/ContentIssue.types"

relaxAsyncUtilTimeout()

const PUBLIC_ROOT = join(process.cwd(), "public")
let copyRoot = ""

function describeIssues(issues: ContentIssue[]) {
    return issues.map((issue) => `${issue.path}: ${issue.message}`)
}

function describeSchemaIssues(result: {
    success: boolean
    error?: { issues: { path: PropertyKey[]; message: string }[] }
}) {
    return (result.error?.issues ?? []).map(
        (issue) => `${issue.path.map(String).join(".")}: ${issue.message}`
    )
}

afterEach(async () => {
    if (copyRoot) {
        await rm(copyRoot, { recursive: true, force: true })
        copyRoot = ""
    }
})

describe("conteúdo de public/", () => {
    it("segue o contrato de dados em todos os idiomas", async () => {
        const issues = validateContent(await readContentSnapshot(PUBLIC_ROOT))

        expect(describeIssues(issues)).toEqual([])
    })

    it.each(SUPPORTED_LANGUAGES)(
        "os arquivos de %s passam nos schemas de execução",
        async (lang) => {
            const { profile, projects, timeline } = (await readContentSnapshot(PUBLIC_ROOT))
                .languages[lang]

            expect([
                describeSchemaIssues(profileSchema.safeParse(profile)),
                describeSchemaIssues(
                    listResponse(projectRecordSchema).safeParse({ items: projects })
                ),
                describeSchemaIssues(
                    listResponse(timelineItemRecordSchema).safeParse({ items: timeline })
                )
            ]).toEqual([[], [], []])
        }
    )

    it.each(SUPPORTED_LANGUAGES)("todo projeto de %s tem ao menos uma imagem", async (lang) => {
        const snapshot = await readContentSnapshot(PUBLIC_ROOT)
        const projects = snapshot.languages[lang].projects ?? []

        expect(projects.length).toBeGreaterThan(0)
        expect(projects.filter((project) => project.images.length < 1)).toEqual([])
    })

    it.each(SUPPORTED_LANGUAGES)("o perfil de %s tem a foto", async (lang) => {
        const snapshot = await readContentSnapshot(PUBLIC_ROOT)

        expect(snapshot.languages[lang].profile?.photo).toBeDefined()
    })

    it("reprova uma cópia com um JSON quebrado", async () => {
        copyRoot = await mkdtemp(join(tmpdir(), "content-copy-"))
        await cp(join(PUBLIC_ROOT, "content"), join(copyRoot, "content"), { recursive: true })
        await cp(join(PUBLIC_ROOT, "images"), join(copyRoot, "images"), { recursive: true })
        const target = join(copyRoot, "content", "en", "projects.json")
        const original = await readFile(target, "utf-8")
        await writeFile(target, original.replace(/"date": "\d{4}-\d{2}"/, '"date": "2026-13"'))

        const issues = validateContent(await readContentSnapshot(copyRoot))

        expect(describeIssues(issues)).toContain(
            'content/en/projects.json#items[0].date: Data fora do formato AAAA-MM: "2026-13"'
        )
    })
})

const PROCONCHAT_ID = "01a210bc-22e7-7c28-81a6-6ff53112a53e"

describe("ProconChat Jacareí no conteúdo", () => {
    it.each(SUPPORTED_LANGUAGES)(
        "o ProconChat de %s não tem link de demonstração e mantém o repositório",
        async (lang) => {
            const snapshot = await readContentSnapshot(PUBLIC_ROOT)
            const proconChat = (snapshot.languages[lang].projects ?? []).find(
                (project) => project.id === PROCONCHAT_ID
            )

            expect(proconChat?.demoUrl).toBeUndefined()
            expect(proconChat?.repositoryUrl).toBe(
                "https://github.com/Steel-Hard/ProconChat_Jacarei"
            )
        }
    )
})

const INTERNSHIP_TERMS = /estagi|internship|\bintern\b|pasante|pasant[ií]a/i

describe("cargo Júnior no conteúdo", () => {
    it.each(SUPPORTED_LANGUAGES)(
        "profile.json e timeline.json de %s não falam de estágio",
        async (lang) => {
            const folder = join(PUBLIC_ROOT, "content", lang)
            const profile = await readFile(join(folder, "profile.json"), "utf-8")
            const timeline = await readFile(join(folder, "timeline.json"), "utf-8")

            expect(profile).not.toMatch(INTERNSHIP_TERMS)
            expect(timeline).not.toMatch(INTERNSHIP_TERMS)
        }
    )

    it.each(SUPPORTED_LANGUAGES)(
        "a formação em curso de %s usa a instituição curta Fatec Jacareí e mantém o curso",
        async (lang) => {
            const snapshot = await readContentSnapshot(PUBLIC_ROOT)
            const education = (snapshot.languages[lang].timeline ?? []).find(
                (item) => item.kind === "education" && item.end === undefined
            )

            expect(education?.organization).toBe("Fatec Jacareí")
            expect(education?.title).toMatch(/Multiplataforma|Multiplatform/)
        }
    )

    it.each(SUPPORTED_LANGUAGES)(
        "a formação em curso de %s explica o início em São José dos Campos e a turma de 2024 em Jacareí",
        async (lang) => {
            const snapshot = await readContentSnapshot(PUBLIC_ROOT)
            const education = (snapshot.languages[lang].timeline ?? []).find(
                (item) => item.kind === "education" && item.end === undefined
            )
            const details = (education?.details ?? []).join(" · ")

            expect(education?.start).toBe("2023-02")
            expect(details).toMatch(/2023.*Fatec São José dos Campos/)
            expect(details).toMatch(/2024.*Fatec Jacareí|Fatec Jacareí.*2024/)
            expect(details).toContain("2027")
        }
    )

    it.each(SUPPORTED_LANGUAGES)(
        "o currículo %s explica o início em São José dos Campos e a turma de 2024 em Jacareí",
        async (lang) => {
            const resume = await readFile(join(PUBLIC_ROOT, "cv", `cv-${lang}.md`), "utf-8")

            expect(resume).toMatch(/2023.*Fatec São José dos Campos/)
            expect(resume).toMatch(/2024.*Fatec Jacareí|Fatec Jacareí.*2024/)
        }
    )

    it.each(SUPPORTED_LANGUAGES)(
        "a formação em curso de %s lista as ABPs do 1º ao 6º semestre, em ordem, com repositório",
        async (lang) => {
            const snapshot = await readContentSnapshot(PUBLIC_ROOT)
            const content = snapshot.languages[lang]
            const education = (content.timeline ?? []).find(
                (item) => item.kind === "education" && item.end === undefined
            )
            const linked = (education?.projectIds ?? []).map((id) =>
                (content.projects ?? []).find((project) => project.id === id)
            )
            const semesters = linked.map((project) => Number(project?.summary.match(/\d/)?.[0]))

            expect(new Set(semesters)).toEqual(new Set([1, 2, 3, 4, 5, 6]))
            expect(semesters).toEqual(semesters.toSorted((first, second) => first - second))
            linked.forEach((project) => {
                expect(project?.summary).toContain("ABP")
                expect(project?.category).toBe("academic")
                expect(project?.repositoryUrl).toMatch(/^https:\/\/github\.com\//)
            })
        }
    )

    it.each(SUPPORTED_LANGUAGES)(
        "o currículo %s não fala de estágio e declara o cargo",
        async (lang) => {
            const resume = await readFile(join(PUBLIC_ROOT, "cv", `cv-${lang}.md`), "utf-8")
            const role = JSON.parse(
                await readFile(join(PUBLIC_ROOT, "content", lang, "profile.json"), "utf-8")
            ).role

            expect(resume).not.toMatch(INTERNSHIP_TERMS)
            expect(resume.toLowerCase()).toContain(`incicle — ${role.toLowerCase()}`)
        }
    )

    it.each(SUPPORTED_LANGUAGES)(
        "o heading da Início, o role do perfil e o título da experiência atual de %s são iguais",
        async (lang) => {
            const snapshot = await readContentSnapshot(PUBLIC_ROOT)
            const home = JSON.parse(
                await readFile(join(process.cwd(), "src", "locales", lang, "home.json"), "utf-8")
            )
            const current = buildCurrentTimeline(snapshot.languages[lang].timeline ?? [], [])
                .items[0]

            expect(snapshot.languages[lang].profile?.role).toBe(home.heading)
            expect(current.title).toBe(home.heading)
        }
    )

    it.each(SUPPORTED_LANGUAGES)(
        "a experiência atual de %s é a da InCicle desde 2026-05",
        async (lang) => {
            const snapshot = await readContentSnapshot(PUBLIC_ROOT)
            const current = buildCurrentTimeline(snapshot.languages[lang].timeline ?? [], [])
                .items[0]

            expect(current.organization).toBe("InCicle")
            expect(current.start).toBe("2026-05")
        }
    )
})

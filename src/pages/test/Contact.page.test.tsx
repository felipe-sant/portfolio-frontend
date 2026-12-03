import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { MemoryRouter } from "react-router-dom"
import userEvent from "@testing-library/user-event"
import { act, screen, waitFor } from "@testing-library/react"
import clearContentCache from "@/services/content/clearContentCache"
import setLanguage from "@/i18n/setLanguage"
import ContactPage from "@/pages/Contact.page"
import buildProfile from "@/testUtils/buildProfile"
import expectNoAxeViolations from "@/testUtils/expectNoAxeViolations"
import failFetchAfter from "@/testUtils/failFetchAfter"
import relaxAsyncUtilTimeout from "@/testUtils/relaxAsyncUtilTimeout"
import renderWithStore from "@/testUtils/renderWithStore"
import stubContentFetch from "@/testUtils/stubContentFetch"
import type Profile from "@/types/profile/Profile.types"

relaxAsyncUtilTimeout()

const flag = vi.hoisted(() => ({ enabled: false }))

vi.mock("@/utils/contactFormEnabled", () => ({
    get default() {
        return flag.enabled
    }
}))

const SITE_URL = "http://localhost:5173"
const LINKEDIN_LINK_NAME = "Enviar mensagem no LinkedIn (abre em nova aba)"

const PROFILE = buildProfile({
    location: {
        city: "São José dos Campos",
        region: "SP",
        countryCode: "BR",
        detail: "Remoto ou híbrido"
    },
    links: { linkedin: "https://www.linkedin.com/in/example" },
    contact: {
        responseTime: { label: "Em até 1 dia útil", detail: "Fuso GMT-3" }
    }
})

function stubProfiles(profile: Profile = PROFILE) {
    return stubContentFetch({
        "content/pt-BR/profile.json": profile,
        "content/en/profile.json": profile,
        "content/es/profile.json": profile
    })
}

function renderPage() {
    return renderWithStore(
        <MemoryRouter>
            <ContactPage />
        </MemoryRouter>
    )
}

function readJsonLd() {
    const script = document.querySelector('script[type="application/ld+json"]')
    return JSON.parse(script?.textContent ?? "null")
}

beforeEach(() => {
    flag.enabled = false
    stubProfiles()
})

afterEach(() => {
    vi.unstubAllGlobals()
})

describe("ContactPage", () => {
    it("com a flag desligada mostra h1, abertura direta e canais, sem formulário", async () => {
        const { container } = renderPage()

        expect(screen.getByRole("heading", { level: 1, name: "Contato" })).toBeInTheDocument()
        expect(
            screen.getByText(
                "Projeto, freelance ou vaga: me chame no LinkedIn contando o contexto e o prazo."
            )
        ).toBeInTheDocument()
        expect(await screen.findByRole("link", { name: LINKEDIN_LINK_NAME })).toBeInTheDocument()
        expect(container.querySelector("form")).toBeNull()
        expect(screen.queryByRole("textbox")).not.toBeInTheDocument()
        expect(screen.queryByText("Sem newsletter e sem cadastro.")).not.toBeInTheDocument()
    })

    it("Baixar CV é link do PDF e o clique abre o modal de pré-visualização", async () => {
        renderPage()
        await screen.findByRole("link", { name: LINKEDIN_LINK_NAME })
        const resume = screen.getByRole("link", {
            name: "Baixar CV (PDF), abre a pré-visualização"
        })

        expect(resume).toHaveAttribute("href", "/cv/cv-pt-BR.pdf")

        await userEvent.click(resume)

        expect(await screen.findByRole("dialog", { name: "Currículo" })).toBeInTheDocument()
    })

    it("com a flag ligada mostra a abertura do formulário e os canais depois dele", async () => {
        flag.enabled = true
        const { container } = renderPage()

        const form = await waitFor(() => {
            const element = container.querySelector("form")
            expect(element).toBeInTheDocument()
            return element as HTMLFormElement
        })
        const email = await screen.findByRole("link", { name: LINKEDIN_LINK_NAME })

        expect(screen.getByText("Conte o escopo, o prazo e o que já existe.")).toBeInTheDocument()
        expect(form.compareDocumentPosition(email) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    })

    it("mostra o selo com o rótulo de disponibilidade e o esconde quando não há", async () => {
        const { unmount } = renderPage()

        expect(screen.queryByText("Disponível para projetos")).not.toBeInTheDocument()
        expect(await screen.findByText("Disponível para projetos")).toBeInTheDocument()
        unmount()

        stubProfiles(
            buildProfile({ ...PROFILE, availability: { isAvailable: false, label: "Fechado" } })
        )
        renderPage()
        await screen.findByRole("link", { name: LINKEDIN_LINK_NAME })

        expect(screen.queryByText("Fechado")).not.toBeInTheDocument()
    })

    it("carregando mostra h1, abertura e formulário na hora e canais em skeleton", async () => {
        flag.enabled = true
        stubProfiles()
        const { container } = renderPage()

        expect(screen.getByRole("heading", { level: 1, name: "Contato" })).toBeInTheDocument()
        expect(screen.getByText("Conte o escopo, o prazo e o que já existe.")).toBeInTheDocument()
        expect(
            screen.getAllByRole("status").some((status) => status.textContent === "Carregando...")
        ).toBe(true)
        await waitFor(() => expect(container.querySelector("form")).toBeInTheDocument())
        await screen.findByRole("link", { name: LINKEDIN_LINK_NAME })
    })

    it("erro do perfil mostra o alerta e Tentar novamente refaz a consulta", async () => {
        flag.enabled = true
        const allow = failFetchAfter(stubProfiles(), 0)
        renderPage()

        const alert = await screen.findByRole("alert")

        expect(alert).toHaveTextContent("Não foi possível carregar os canais de contato.")
        await waitFor(() => expect(document.querySelector("form")).toBeInTheDocument())

        allow()
        await userEvent.click(screen.getByRole("button", { name: "Tentar novamente" }))

        expect(await screen.findByRole("link", { name: LINKEDIN_LINK_NAME })).toBeInTheDocument()
        expect(screen.queryByText("Não foi possível carregar os canais de contato.")).toBeNull()
    })

    it("A11Y-G14: com o retry falhando de novo o foco vai para o alerta, que volta ao DOM depois da consulta", async () => {
        flag.enabled = true
        let calls = 0
        const gate = Promise.withResolvers<void>()
        clearContentCache()
        vi.stubGlobal(
            "fetch",
            vi.fn(async () => {
                calls += 1
                if (calls > 1) {
                    await gate.promise
                }
                return new Response("", { status: 500 })
            })
        )
        renderPage()
        await screen.findByRole("alert")

        await userEvent.click(screen.getByRole("button", { name: "Tentar novamente" }))
        await waitFor(() => expect(calls).toBeGreaterThan(1))
        await waitFor(() => expect(screen.queryByRole("alert")).toBeNull())
        gate.resolve()

        await waitFor(() => expect(screen.getByRole("alert")).toHaveFocus(), { timeout: 3000 })
        expect(document.activeElement?.id).toBe("contact-alert")
    })

    it("A11Y-G14: com o retry funcionando o foco vai para o título", async () => {
        flag.enabled = true
        const allow = failFetchAfter(stubProfiles(), 0)
        renderPage()
        await screen.findByRole("alert")

        allow()
        await userEvent.click(screen.getByRole("button", { name: "Tentar novamente" }))

        await waitFor(() =>
            expect(screen.getByRole("heading", { level: 1, name: "Contato" })).toHaveFocus()
        )
    })

    it("declara título, descrição, canônica, hreflang, Open Graph e JSON-LD ContactPage", async () => {
        renderPage()

        expect(document.title).toBe("Contato · Luiz Felipe dos Santos")
        expect(document.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(
            "Como falar com Luiz Felipe dos Santos: LinkedIn e currículo."
        )
        expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
            `${SITE_URL}/pt-BR/contact`
        )
        expect(document.head.querySelectorAll("link[rel='alternate'][hreflang]")).toHaveLength(4)
        expect(
            document.head.querySelector('meta[property="og:title"]')?.getAttribute("content")
        ).toBe("Contato · Luiz Felipe dos Santos")
        expect(
            document.head.querySelector('meta[name="twitter:card"]')?.getAttribute("content")
        ).toBeTruthy()
        expect(
            document.head.querySelector('meta[property="og:image"]')?.getAttribute("content")
        ).toBe(`${SITE_URL}/images/share/pt-BR/contact.png`)
        expect(
            document.head.querySelector('meta[property="og:image:alt"]')?.getAttribute("content")
        ).toBe("Gato ao lado do nome Luiz Felipe dos Santos e do título Contato")
        expect(readJsonLd()["@type"]).toBe("ContactPage")
        await screen.findByRole("link", { name: LINKEDIN_LINK_NAME })
        expect(readJsonLd().mainEntity.email).toBeUndefined()
        expect(JSON.stringify(readJsonLd())).not.toContain("@example.com")
    })

    it("tem um h1 e nenhum main próprio", async () => {
        const { container } = renderPage()
        await screen.findByRole("link", { name: LINKEDIN_LINK_NAME })

        expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1)
        expect(container.querySelector("main")).toBeNull()
    })

    it.each(["en", "es"] as const)(
        "mantém o lang e a canônica no idioma do caminho em %s",
        async (language) => {
            flag.enabled = true
            await setLanguage(language)
            renderPage()
            await waitFor(() =>
                expect(document.head.querySelector('link[rel="canonical"]')).toBeInTheDocument()
            )

            expect(document.documentElement.lang).toBe(language)
            expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
                `${SITE_URL}/${language}/contact`
            )
        }
    )

    it("atualiza o texto ao trocar o idioma com a página aberta", async () => {
        renderPage()
        await screen.findByRole("link", { name: LINKEDIN_LINK_NAME })

        await act(() => setLanguage("en"))

        expect(screen.getByRole("heading", { level: 1, name: "Contact" })).toBeInTheDocument()
        expect(document.title).toBe("Contact · Luiz Felipe dos Santos")
    })

    it("não tem violações de acessibilidade com a flag desligada e ligada", async () => {
        const { container, unmount } = renderPage()
        await screen.findByRole("link", { name: LINKEDIN_LINK_NAME })

        await expectNoAxeViolations(container)
        unmount()

        flag.enabled = true
        const view = renderPage()
        await screen.findByRole("link", { name: LINKEDIN_LINK_NAME })
        await waitFor(() => expect(view.container.querySelector("form")).toBeInTheDocument())

        await expectNoAxeViolations(view.container)
    })
})

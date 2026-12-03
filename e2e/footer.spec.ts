import { expect, test } from "@playwright/test"
import type { Page } from "@playwright/test"
import FATEC_BASE_PATH from "@scripts/fatecBasePath"
import readAppVersion from "./support/readAppVersion"
import readProfile from "./support/readProfile"
import UI_TEXTS from "./support/uiTexts"
import waitForHydration from "./support/waitForHydration"

const LANGUAGES = ["pt-BR", "en", "es"] as const
const AUTHOR = "Luiz Felipe dos Santos"

async function openHome(page: Page, language: string = "pt-BR") {
    await page.goto(language)
    await page.getByRole("heading", { level: 1 }).waitFor()
    await waitForHydration(page)
}

test.describe("rodapé", () => {
    test("RF-LAY-20: o rodapé é o landmark contentinfo", async ({ page }) => {
        await openHome(page)

        await expect(page.getByRole("contentinfo")).toBeVisible()
    })

    for (const language of LANGUAGES) {
        test(`RF-LAY-21: a disponibilidade de ${language} vem do conteúdo do idioma e o rodapé não mostra e-mail`, async ({
            page
        }) => {
            const profile = readProfile(language)
            await openHome(page, language)

            const footer = page.getByRole("contentinfo")
            await expect(footer).toContainText(profile.availabilityLabel)
            await expect(footer).not.toContainText(/[\w.+-]+@[\w-]+\.[a-z]{2,}/)
        })

        test(`RF-LAY-22, RF-LAY-15: o botão de contato em ${language} aponta para a tela de contato do idioma e leva até ela`, async ({
            page
        }) => {
            await openHome(page, language)
            const cta = page
                .getByRole("contentinfo")
                .getByRole("link", { name: UI_TEXTS[language].contactCta })

            await expect(cta).toHaveAttribute("href", `${FATEC_BASE_PATH}${language}/contact`)
            await cta.click()

            await expect(page).toHaveURL(new RegExp(`/${language}/contact$`))
        })
    }

    test("RF-LAY-24: GitHub e LinkedIn abrem em nova aba com o perfil do conteúdo e rel seguro", async ({
        page
    }) => {
        const profile = readProfile("pt-BR")
        await openHome(page)
        const footer = page.getByRole("contentinfo")
        const expected = [
            { name: `GitHub de ${AUTHOR} (abre em nova aba)`, href: profile.github },
            { name: `LinkedIn de ${AUTHOR} (abre em nova aba)`, href: profile.linkedin }
        ]

        for (const { name, href } of expected) {
            const link = footer.getByRole("link", { name })
            await expect(link).toHaveAttribute("href", href)
            await expect(link).toHaveAttribute("target", "_blank")
            await expect(link).toHaveAttribute("rel", /noopener/)
            await expect(link).toHaveAttribute("rel", /noreferrer/)
        }
    })

    test("RF-LAY-24: o rodapé não tem link mailto nem botão de copiar e-mail", async ({ page }) => {
        await openHome(page)
        const footer = page.getByRole("contentinfo")

        await expect(footer.locator("a[href^='mailto:']")).toHaveCount(0)
        await expect(footer.getByRole("button")).toHaveCount(0)
    })

    test("RF-LAY-25: a barra inferior mostra o ano atual, o nome e a versão do package.json", async ({
        page
    }) => {
        await openHome(page)

        const footer = page.getByRole("contentinfo")
        await expect(footer).toContainText(`© ${new Date().getFullYear()} · ${AUTHOR}`)
        await expect(footer).toContainText(`v${readAppVersion()}`)
    })
})

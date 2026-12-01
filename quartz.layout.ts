import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// Componentes compartilhados por todas as páginas
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: {
      "Biblioteca no GitHub": "https://github.com/nexcau-create/biblioteca-energias",
    },
  }),
}

// Páginas de conteúdo individual
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        { Component: Component.Search(), grow: true },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.Explorer({
      // Oculta permanentemente o antigo livro de Sinergias da navegação.
      filterFn: (node) => node.slugSegment !== "tags" && node.slugSegment !== "sinergias",
      // Mantém a numeração oficial da coleção na árvore lateral.
      mapFn: (node) => {
        if (node.slugSegment === "elementos") {
          node.displayName = "Livro VII — Elementos"
        }
      },
    }),
  ],
  right: [Component.DesktopOnly(Component.TableOfContents())],
}

// Páginas de listagem
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        { Component: Component.Search(), grow: true },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.Explorer({
      // Oculta permanentemente o antigo livro de Sinergias da navegação.
      filterFn: (node) => node.slugSegment !== "tags" && node.slugSegment !== "sinergias",
      // Mantém a numeração oficial da coleção na árvore lateral.
      mapFn: (node) => {
        if (node.slugSegment === "elementos") {
          node.displayName = "Livro VII — Elementos"
        }
      },
    }),
  ],
  right: [],
}

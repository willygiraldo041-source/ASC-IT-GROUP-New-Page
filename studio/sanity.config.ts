import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './src/schemaTypes'
import type {StructureBuilder} from 'sanity/structure'

const deskStructure = (S: StructureBuilder) =>
  S.list()
    .title('ASC IT GROUP CMS')
    .items([
      // ── Blog ──────────────────────────────────
      S.listItem()
        .title('📝 Blog Posts')
        .child(
          S.documentTypeList('blogPost')
            .title('Blog Posts')
            .defaultOrdering([{field: 'publishedAt', direction: 'desc'}])
        ),
      S.listItem()
        .title('👤 Autores')
        .child(S.documentTypeList('author').title('Autores')),
      S.listItem()
        .title('🏷️ Categorías')
        .child(S.documentTypeList('category').title('Categorías')),

      S.divider(),

      // ── Servicios & Casos ──────────────────────
      S.listItem()
        .title('🛡️ Servicios')
        .child(S.documentTypeList('service').title('Servicios')),
      S.listItem()
        .title('📊 Casos de Éxito')
        .child(S.documentTypeList('caseStudy').title('Casos de Éxito')),

      S.divider(),

      // ── Configuración ──────────────────────────
      S.listItem()
        .title('⚙️ Configuración del Sitio')
        .child(
          S.document()
            .schemaType('settings')
            .documentId('siteSettings')
            .title('Configuración del Sitio')
        ),
    ])

export default defineConfig({
  name: 'default',
  title: 'ASC IT GROUP',

  projectId: '4z0gk085',
  dataset: 'production',

  studioHost: 'ascitgroup',

  plugins: [
    structureTool({structure: deskStructure}),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})

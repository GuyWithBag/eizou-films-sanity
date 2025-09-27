import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schema} from './schemaTypes'
import {muxInput} from 'sanity-plugin-mux-input'

export default defineConfig({
  name: 'default',
  title: 'eizou-films-website',

  projectId: '08hmcpjt',
  dataset: 'production',

  plugins: [structureTool(), visionTool(), muxInput()],

  schema,
})

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import daisyui from 'daisyui'
import path from "path"
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss(),daisyui],
    resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
    optimizeDeps: {
    exclude: ['redux-persist']
  }
,
  daisyui: {
  themes: [
  {
    name: "light",
    label: "Light",
    },
  {
    name: "dark",
    label: "Dark",
    },
  {
    name: "cupcake",
    label: "Cupcake",
    },
  {
    name: "forest",
    label: "Forest",
    },
 {
    name: "bumblebee",
    label: "Bumblebee",
    },
  {
    name: "emerald",
    label: "Emerald",
    },
  {
    name: "corporate",
    label: "Corporate",
    },
  {
    name: "synthwave",
    label: "Synthwave",
    },
  {
    name: "retro",
    label: "Retro",
    },

  {
    name: "valentine",
    label: "Valentine",
    },
  {
    name: "halloween",
    label: "Halloween",
    },
  {
    name: "garden",
    label: "Garden",
    },

{
    name: "lofi",
    label: "Lofi",
    },
  {
    name: "pastel",
    label: "Pastel",
    },
  {
    name: "fantasy",
    label: "Fantasy",
    },
  {
    name: "wireframe",
    label: "Wireframe",
    },
  {
    name: "black",
    label: "Black",
    },
 {
    name: "luxury",
    label: "Luxury",
    },
  {
    name: "dracula",
    label: "Dracula",
    },
  {
    name: "cmyk",
    label: "CMYK",
    },
  {
    name: "autumn",
    label: "Autumn",
    },
  {
    name: "business",
    label: "Business",
    },
 {
    name: "acid",
    label: "Acid",
    },
  {
    name: "lemonade",
    label: "Lemonade",
    },
  {
    name: "night",
    label: "Night",
    },
  {
    name: "coffee",
    label: "Coffee",
    },
  {
    name: "winter",
    label: "Winter",
    },
  {
    name: "dim",
    label: "Dim",
    },
  {
    name: "nord",
    label: "Nord",
    },
  {
    name: "sunset",
    label: "Sunset",
    },

  ]
}

})

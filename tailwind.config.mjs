/** @type {import('tailwindcss').Config} */
import defaultTheme from 'tailwindcss/defaultTheme'

export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    // ¡Añade esta línea!
    darkMode: 'class', 
    
    theme: {
        extend: {
            fontFamily: {
                Roboto: ['Roboto', ...defaultTheme.fontFamily.sans],
                FacultyGlyphic: ['FacultyGlyphic', ...defaultTheme.fontFamily.sans],
                HostGrotesk:['HostGrotesk', ...defaultTheme.fontFamily.sans],
                HostGrotesk2:['HostGrotesk2', ...defaultTheme.fontFamily.sans],
                Lato:['Lato', ...defaultTheme.fontFamily.sans],
                PlayfairDisplay:['PlayfairDisplay', ...defaultTheme.fontFamily.sans],
                Lora:['Lora', ...defaultTheme.fontFamily.sans],
              },
        },
    },
    plugins: [],
}
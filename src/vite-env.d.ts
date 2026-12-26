/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />
/** True only in test mode, which uses a pretend database on this computer. */
declare const __TEST_MODE__: boolean
/** The made-up login used by the pretend database. Empty in the real site. */
declare const __TEST_LOGIN__: string

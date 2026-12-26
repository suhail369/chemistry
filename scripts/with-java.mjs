// Runs a command with Java 25, which the Firebase emulator needs, without changing the Mac's own Java.
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'

const home = ['/opt/homebrew/opt/openjdk@25', '/usr/local/opt/openjdk@25'].find(existsSync)
export const env = home ? { ...process.env, JAVA_HOME: home, PATH: `${home}/bin:${process.env.PATH}` } : process.env

if (process.argv[1]?.endsWith('with-java.mjs')) {
  const [command, ...args] = process.argv.slice(2)
  spawn(command, args, { stdio: 'inherit', env }).on('exit', (code) => process.exit(code ?? 1))
}

const isCodeSandbox = 'SANDBOX_URL' in process.env || 'CODESANDBOX_HOST' in process.env
const isProduction = process.env.NODE_ENV === 'production'

export default {
    root: 'src/',
    publicDir: '../static/',
    base: isProduction ? '/' : './',
    server:
    {
        host: true,
        open: !isCodeSandbox // Open if it's not a CodeSandbox
    },
    build:
    {
        outDir: '../dist',
        emptyOutDir: true,
        sourcemap: true
    }
}
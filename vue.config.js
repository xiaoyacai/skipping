// 引入等比适配插件
const px2rem = require('postcss-px2rem')

// 配置基本大小
const postcss = px2rem({
    // 基准大小 baseSize，需要和rem.js中相同
    remUnit: 80
})

// 使用等比适配插件
module.exports = {
    publicPath: process.env.NODE_ENV === 'production'
        ? './'   // 生产环境使用相对路径
        : '/',   // 开发环境保持默认
    outputDir: 'dist',
    lintOnSave: false,
    css: {
        loaderOptions: {
            postcss: {
                plugins: [
                    postcss
                ]
            }
        }
    },
    productionSourceMap: false,

    devServer: {
        // contentBase: path.join(__dirname, "dist"),
        headers: {
            'X-foo': '112233'
        },
        hot: true, //热更新替换，更新页面
        port: 8080, // 确保与 Electron 加载端口一致
        host: 'localhost', //指定要使用的主机IP。默认情况下这是192.168.3.122。
        open: true, //自动启动浏览器
        compress: true, //为所服务的一切启用gzip压缩
        disableHostCheck: true, // 允许任意主机访问
        proxy: {
            '/api': {
                target: 'http://192.168.3.122:29081', // 目标接口的域名
                // target: 'http://118.121.201.4:8103/',
                // secure: true,  // https 的时候 使用该参数
                changeOrigin: true, // 是否跨域
                pathRewrite: {
                    '^/api': 'api' // 重写路径
                }
            }
        }
    },
    chainWebpack: config => {
        // 处理音频文件
        config.module
            .rule('audio')
            .test(/\.(mp3|MP3|wav|ogg)$/)
            .use('file-loader')
            .loader('file-loader')
            .options({
                name: 'audio/[name].[hash:8].[ext]'
            })
            .end()
        config.module
            .rule('swf')
            .test(/\.swf$/)
            .use('url-loader')
            .loader('url-loader')
            .options({
                limit: 10000
            })
    },
} 
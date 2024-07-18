// 引入等比适配插件
const px2rem = require('postcss-px2rem')

// 配置基本大小
const postcss = px2rem({
    // 基准大小 baseSize，需要和rem.js中相同
    remUnit: 80
})

// 使用等比适配插件
module.exports = {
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
        port: '8081', // 端口号
        host: 'localhost', //指定要使用的主机IP。默认情况下这是localhost。
        open: true, //自动启动浏览器
        compress: true, //为所服务的一切启用gzip压缩
        // proxy: {
        //     '/api': {

        //         target: 'http://1.94.5.139:90', // 目标接口的域名
        //         // target: 'http://118.121.201.4:8103/',
        //         // secure: true,  // https 的时候 使用该参数
        //         changeOrigin: true, // 是否跨域
        //         pathRewrite: {
        //             '^/api': '' // 重写路径
        //         }
        //     }
        // }
    },
    chainWebpack: config => {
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
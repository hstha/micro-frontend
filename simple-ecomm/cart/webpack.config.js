const HTMLWebpackPlugin = require('html-webpack-plugin');
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const { devServer, plugins } = require('../products/webpack.config');

module.exports = {
    mode: 'development',
    devServer: {
        port: 8082,
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'carts',
            filename: 'remoteEntry.js',
            exposes: {
                './CartShow': './src/bootstrap',
            },
            shared: ['faker'] // If the version of faker is the same across apps, it will be shared or else it will be bundled separately
            // shared: {
            //     faker: {
            //         singleton: true, // Ensures only one instance of faker is used even if multiple versions of faker are present
            //     },
            // }
        }),
        new HTMLWebpackPlugin({
            template: './public/index.html',
        }),
    ]
}

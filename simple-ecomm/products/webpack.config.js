const HtmlWebpackPlugin = require('html-webpack-plugin');
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');

module.exports = {
    mode: 'development',
    devServer: {
        port: 8081
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'products',
            filename: 'remoteEntry.js',
            exposes: {
                './ProductsList': './src/bootstrap'
            },

            shared: ['faker'] // If the version of faker is the same across apps, it will be shared or else it will be bundled separately
            // shared: {
            //     faker: {
            //         singleton: true, // Ensures only one instance of faker is used even if multiple versions of faker are present
            //     },
            // }
        }),
        new HtmlWebpackPlugin({
            template: './public/index.html'
        })
    ]
}

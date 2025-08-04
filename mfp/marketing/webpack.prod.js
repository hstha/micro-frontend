const {} = require('webpack-merge');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');
const commonConfig = require('./webpack.common.js');
const packageJson = require('./package.json');

const prodConfig = {
    mode: 'production',
    name: '[name].[contenthash].js',
    output: {
        filename: '[name].[contenthash].js', // cache busting
        publicPath: '/marketing/latest/' // specify the public path for production
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'marketing',
            filename: 'remoteEntry.js',
            exposes: {
                './MarketingApp': './src/bootstrap'
            },
            shared: packageJson.devDependencies
        })
    ]
};

module.exports = merge(commonConfig, prodConfig);

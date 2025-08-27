const path = require('path');

module.exports = {
  mode: 'production',
  entry: './src/single-spa-entry-simple.js',
  output: {
    path: path.resolve(__dirname, 'static/mfdocumentation'),
    filename: 'main.js',
    library: 'TigmedDocumentationWeb',
    libraryTarget: 'umd',
    clean: true
  },
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx']
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env']
          }
        },
        exclude: /node_modules/
      }
    ]
  },
  devtool: 'source-map'
};
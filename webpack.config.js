const path = require("path");
const glob = require("glob");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

const pages = glob.sync("./src/views/pages/*.html");
const htmlPlugins = pages.map((templatePath) => {
  const name = path.basename(templatePath, ".html");
  return new HtmlWebpackPlugin({
    filename: name === "index" ? "index.html" : `${name}/index.html`,
    template: templatePath,
    cache: false,
    minify: false,
    inject: "body",
  });
});

module.exports = {
  mode: "development",
  entry: {
    main: "./src/scripts/index.js",
  },
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "assets/scripts/[name].js",
    clean: true,
  },
  devtool: false,

  optimization: {
    minimize: false,
    minimizer: [],
    splitChunks: {
      chunks: "all",
      cacheGroups: {
        nodeVendors: {
          test: /[\\/]node_modules[\\/]/,
          name: "node-vendors",
          filename: "assets/scripts/node-vendors.js",
          chunks: "all",
          enforce: true,
          priority: 10,
        },
        styles: {
          name: "styles",
          test: /\.(css|scss|sass)$/,
          chunks: "all",
          enforce: true,
          priority: 20,
        },
        common: {
          name: "common",
          filename: "assets/scripts/common.js",
          minChunks: 2,
          chunks: "all",
          priority: 5,
        },
      },
    },
  },
  module: {
    rules: [
      {
        test: /\.scss$/,
        use: [
          MiniCssExtractPlugin.loader,
          {
            loader: "css-loader",
            options: {
              importLoaders: 1,
            },
          },
          "sass-loader",
        ],
      },
      {
        test: /\.(woff2?|ttf)$/,
        type: "asset/resource",
        generator: {
          filename: "assets/fonts/[name][ext]",
        },
      },
      {
        test: /\.(png|jpe?g|gif|svg)$/i,
        type: "asset/resource",
        generator: {
          filename: (pathData) => {
            // Получаем путь к файлу из pathData
            // В webpack 5 путь к ресурсу обычно находится в module.resource
            const filePath = pathData.module?.resource || pathData.filename || "";
            if (!filePath) {
              return `assets/images/[name].[contenthash:8][ext]`;
            }

            // Нормализуем путь (обрабатываем как абсолютные, так и относительные пути)
            const absolutePath = path.isAbsolute(filePath) 
              ? filePath 
              : path.resolve(__dirname, filePath);
            
            const imagesPath = path.resolve(__dirname, "src/assets/images");
            const relativePath = path.relative(imagesPath, absolutePath);

            // Если файл находится в src/assets/images или его подпапках
            if (relativePath && !relativePath.startsWith("..") && relativePath !== "") {
              const dir = path.dirname(relativePath);
              const name = path.basename(relativePath, path.extname(relativePath));
              const ext = path.extname(relativePath);
              
              // Нормализуем разделители путей для кроссплатформенности
              const normalizedDir = dir.replace(/\\/g, "/");
              
              if (dir === "." || normalizedDir === ".") {
                return `assets/images/${name}.[contenthash:8]${ext}`;
              }
              return `assets/images/${normalizedDir}/${name}.[contenthash:8]${ext}`;
            }

            // Для файлов вне src/assets/images используем старую логику
            return `assets/images/[name].[contenthash:8][ext]`;
          },
        },
      },
      {
        test: /\.html$/,
        use: [
          "html-loader",
          {
            loader: "posthtml-loader",
            options: {
              plugins: [
                require("posthtml-extend")({
                  root: path.resolve(__dirname, "src/views"),
                }),
                require("posthtml-include")({
                  root: path.resolve(__dirname, "src/views"),
                }),
              ],
            },
          },
        ],
      },
    ],
  },
  plugins: [
    ...htmlPlugins,
    new MiniCssExtractPlugin({
      filename: "assets/styles/[name].css",
      experimentalUseImportModule: false,
    }),
  ],
  devServer: {
    static: "./dist",
    hot: true,
  },
};

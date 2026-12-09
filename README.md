[![Netlify Status](https://api.netlify.com/api/v1/badges/e237d36c-3977-4bd5-b3c7-bc554cedc579/deploy-status)](https://app.netlify.com/sites/kaibunmaker/deploys)

# 回文メーカー
回文を作成して共有できるサービス

<img src="meta/iphone.png" width="300">

## 開発
### 初期設定
#### パッケージをインストール
```sh
$ npm i
```

または

```sh
$ yarn install
```

#### 設定ファイルを作成
`config.sample.json`ファイルをコピーして`config.json`ファイルを作成します。

```sh
$ cp config.sample.json config.json
```

以下の設定例を参考に、作成した `config.json` の値を変更してください。

<!-- automd:file src=/config.sample.json code lang=json no-name -->

```json
{
  "BASE_DIR": "/",
  "TWITTER_ID": "munieru_jp",
  "OG_IMAGE_PATH": "favicon-256x256.png",
  "ORIGIN": "http://localhost:3000/"
}
```

<!-- /automd -->

- `BASE_DIR` はデプロイ先のベースディレクトリです。
- `TWITTER_ID` は Twitter の ID です。
- `OG_IMAGE_PATH` は OGP 画像のパスです。
- `ORIGIN` はデプロイ先のオリジンです。

`config.sample.json` を変更したら、`npm run docs:generate` で README の設定例を更新します。

静的サイトは `npm run generate` で `.output/public` に生成されます。

## 関連リンク
* [回文を作成して共有できるサービス「回文メーカー」をNuxt.js + Vuetify.jsで作った - Qiita](https://qiita.com/munieru_jp/items/0b9ab21af10cd41e98ba)

# @tomix-jp/plugin-right-aligned-number

NocoBase のテーブルや詳細画面で、数値フィールドを右寄せ表示するためのプラグインです。
Nocobase v2.x に対応

## インストール方法

### 方法1：プラグインマネージャーからアップロード（推奨）
1. [Releases](https://github.com/gltomixy/plugin-right-aligned-number) 
    ページから最新のビルド済みアーカイブ（`*.tar.gz` または `*.zip`）をダウンロードします。
2. NocoBase の「プラグインマネージャー」を開き、「アップロード」からダウンロードしたファイルを選択して有効化します。
3. Column Settingsにある Field Component で、right-aligned を選択します。

### 方法2：ソースコードから配置してビルド
1. ソースコードを `packages/plugins/@tomix-jp/plugin-right-aligned-number` に配置します。
2. プロジェクトルートで以下を実行します。
   ```bash
   yarn install
   yarn build @tomix-jp/plugin-right-aligned-number
   yarn nocobase pm add @tomix-jp/plugin-right-aligned-number
   yarn nocobase pm enable @tomix-jp/plugin-right-aligned-number
   ```
